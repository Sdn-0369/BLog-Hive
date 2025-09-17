import { Hono } from "hono";
import { PrismaClient } from '@prisma/client/edge'
import { withAccelerate } from '@prisma/extension-accelerate'
import { decode, sign, verify } from 'hono/jwt'
import { createBlogInput, updateBlogInput } from "sdn_common";


export const blogRouter = new Hono<{
  Bindings: {
    DATABASE_URL: string;
    JWT_SECRET: string;
  },
  Variables: {
    userID: string
  }
}>

type MyJWTPaylod = {
  id: string
}
//middleware
blogRouter.use('/*', async (c, next) => {
  const header = c.req.header("Authorization") || "";//if the header fetching has a problem then it reverts to empty string || so that the typescript compiler doesnot complain 

  const bearer = header.split(" ")[1];

  try {
    const res = await verify(bearer, c.env.JWT_SECRET) as MyJWTPaylod;

    if (!res.id) {
      c.status(403);
      return c.json({ error: "Unauthorized" })

    }
    else {
      c.set("userID", res.id)
      await next();

    }
  }
  catch (e) {
    c.status(403)
    return c.json({
      error: "you are not logged in"
    })
  }


})

blogRouter.post('/', async (c) => {
  const authorId = c.get("userID")
  const prisma = new PrismaClient({
    datasourceUrl: c.env.DATABASE_URL,
  }).$extends(withAccelerate())
  const body = await c.req.json();

  const { success } = createBlogInput.safeParse(body);
  if (!success) {
    c.status(411);
    return c.json({
      message: "inputs not valid"
    })
  }

  const blog = await prisma.post.create({
    data: {
      title: body.title,
      content: body.content,
      authorId: authorId
    }
  })

  return c.json({
    id: blog.id
  })
})


blogRouter.put('/', async (c) => {

  const prisma = new PrismaClient({
    datasourceUrl: c.env.DATABASE_URL,
  }).$extends(withAccelerate())
  const body = await c.req.json();

  const { success } = updateBlogInput.safeParse(body);
  if (!success) {
    c.status(411);
    return c.json({
      message: "inputs not valid"
    })
  }

  const blog = await prisma.post.update({

    where: {
      id: body.id
    },
    data: {
      title: body.title,
      content: body.content
    }
  })

  return c.json({
    id: blog.id
  })

})


blogRouter.get('/bulk', async (c) => {
  const prisma = new PrismaClient({
    datasourceUrl: c.env.DATABASE_URL,
  }).$extends(withAccelerate())

  const blog = await prisma.post.findMany({
    select: {
      content: true,
      title: true,
      id: true,
      publishedAt: true,
      author: {
        select: {
          name: true,
        }
      }
    }
  });

  return c.json({
    blog
  })


})

blogRouter.get('/:id ', async (c) => {
  const prisma = new PrismaClient({
    datasourceUrl: c.env.DATABASE_URL,
  }).$extends(withAccelerate())
  const id = await c.req.param("id ");

  try {
    const blog = await prisma.post.findFirst({
      where: {
        id: id
      },
      select: {
        id: true,
        title: true,
        content: true,
        publishedAt: true,
        author: {
          select: {
            name: true
          }
        }
      }

    })

    return c.json({
      blog
    })
  }
  catch (e) {
    c.status(411);
    return c.json({
      message: "error while fetching blog post"
    })
  }

})
