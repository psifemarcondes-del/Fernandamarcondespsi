import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { z } from "zod";
import {
  getPublishedTestimonials,
  getAllTestimonials,
  getPublishedBlogPosts,
  getBlogPostBySlug,
  getAllBlogPosts,
  getPublishedFaqEntries,
  getAllFaqEntries,
  getPublishedServices,
  getAllServices,
  createContactSubmission,
  getAllContactSubmissions,
  markContactAsRead,
} from "./db";
import { getDb } from "./db";
import { testimonials, blogPosts, faqEntries, services } from "../drizzle/schema";
import { eq } from "drizzle-orm";

const adminProcedure = protectedProcedure.use(async ({ ctx, next }) => {
  if (ctx.user?.role !== "admin") {
    throw new Error("Unauthorized: Admin access required");
  }
  return next({ ctx });
});

export const appRouter = router({
  system: systemRouter,

  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // Public testimonials
  testimonials: router({
    list: publicProcedure.query(() => getPublishedTestimonials()),
    all: adminProcedure.query(() => getAllTestimonials()),
    create: adminProcedure
      .input(
        z.object({
          clientName: z.string().min(1),
          clientRole: z.string().optional(),
          content: z.string().min(1),
          rating: z.number().min(1).max(5).default(5),
          isPublished: z.boolean().default(false),
        })
      )
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new Error("Database not available");
        await db.insert(testimonials).values(input);
        return { success: true };
      }),
    update: adminProcedure
      .input(
        z.object({
          id: z.number(),
          clientName: z.string().min(1).optional(),
          clientRole: z.string().optional(),
          content: z.string().min(1).optional(),
          rating: z.number().min(1).max(5).optional(),
          isPublished: z.boolean().optional(),
        })
      )
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new Error("Database not available");
        const { id, ...data } = input;
        await db.update(testimonials).set(data).where(eq(testimonials.id, id));
        return { success: true };
      }),
    delete: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new Error("Database not available");
        await db.delete(testimonials).where(eq(testimonials.id, input.id));
        return { success: true };
      }),
  }),

  // Blog posts
  blog: router({
    list: publicProcedure.query(() => getPublishedBlogPosts()),
    getBySlug: publicProcedure.input(z.object({ slug: z.string() })).query(({ input }) => getBlogPostBySlug(input.slug)),
    all: adminProcedure.query(() => getAllBlogPosts()),
    create: adminProcedure
      .input(
        z.object({
          title: z.string().min(1),
          slug: z.string().min(1),
          excerpt: z.string().optional(),
          content: z.string().min(1),
          category: z.string().optional(),
          imageUrl: z.string().optional(),
          isPublished: z.boolean().default(false),
          publishedAt: z.date().optional(),
        })
      )
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new Error("Database not available");
        await db.insert(blogPosts).values(input);
        return { success: true };
      }),
    update: adminProcedure
      .input(
        z.object({
          id: z.number(),
          title: z.string().min(1).optional(),
          slug: z.string().min(1).optional(),
          excerpt: z.string().optional(),
          content: z.string().min(1).optional(),
          category: z.string().optional(),
          imageUrl: z.string().optional(),
          isPublished: z.boolean().optional(),
          publishedAt: z.date().optional(),
        })
      )
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new Error("Database not available");
        const { id, ...data } = input;
        await db.update(blogPosts).set(data).where(eq(blogPosts.id, id));
        return { success: true };
      }),
    delete: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new Error("Database not available");
        await db.delete(blogPosts).where(eq(blogPosts.id, input.id));
        return { success: true };
      }),
  }),

  // FAQ
  faq: router({
    list: publicProcedure.query(() => getPublishedFaqEntries()),
    all: adminProcedure.query(() => getAllFaqEntries()),
    create: adminProcedure
      .input(
        z.object({
          question: z.string().min(1),
          answer: z.string().min(1),
          category: z.string().optional(),
          order: z.number().default(0),
          isPublished: z.boolean().default(true),
        })
      )
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new Error("Database not available");
        await db.insert(faqEntries).values(input);
        return { success: true };
      }),
    update: adminProcedure
      .input(
        z.object({
          id: z.number(),
          question: z.string().min(1).optional(),
          answer: z.string().min(1).optional(),
          category: z.string().optional(),
          order: z.number().optional(),
          isPublished: z.boolean().optional(),
        })
      )
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new Error("Database not available");
        const { id, ...data } = input;
        await db.update(faqEntries).set(data).where(eq(faqEntries.id, id));
        return { success: true };
      }),
    delete: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new Error("Database not available");
        await db.delete(faqEntries).where(eq(faqEntries.id, input.id));
        return { success: true };
      }),
  }),

  // Services
  services: router({
    list: publicProcedure.query(() => getPublishedServices()),
    all: adminProcedure.query(() => getAllServices()),
    create: adminProcedure
      .input(
        z.object({
          title: z.string().min(1),
          slug: z.string().min(1),
          description: z.string().min(1),
          icon: z.string().optional(),
          order: z.number().default(0),
          isPublished: z.boolean().default(true),
        })
      )
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new Error("Database not available");
        await db.insert(services).values(input);
        return { success: true };
      }),
    update: adminProcedure
      .input(
        z.object({
          id: z.number(),
          title: z.string().min(1).optional(),
          slug: z.string().min(1).optional(),
          description: z.string().min(1).optional(),
          icon: z.string().optional(),
          order: z.number().optional(),
          isPublished: z.boolean().optional(),
        })
      )
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new Error("Database not available");
        const { id, ...data } = input;
        await db.update(services).set(data).where(eq(services.id, id));
        return { success: true };
      }),
    delete: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new Error("Database not available");
        await db.delete(services).where(eq(services.id, input.id));
        return { success: true };
      }),
  }),

  // Contact form
  contact: router({
    submit: publicProcedure
      .input(
        z.object({
          name: z.string().min(1, "Nome é obrigatório"),
          email: z.string().email("Email inválido"),
          phone: z.string().optional(),
          subject: z.string().min(1, "Assunto é obrigatório"),
          message: z.string().min(10, "Mensagem deve ter pelo menos 10 caracteres"),
          serviceType: z.string().optional(),
        })
      )
      .mutation(async ({ input }) => {
        try {
          const db = await getDb();
          if (!db) throw new Error("Database not available");

          const { contactSubmissions } = await import("../drizzle/schema");
          await db.insert(contactSubmissions).values({
            name: input.name,
            email: input.email,
            phone: input.phone || null,
            subject: input.subject,
            message: input.message,
            serviceType: input.serviceType || null,
            isRead: false,
          });
          return { success: true, message: "Mensagem enviada com sucesso!" };
        } catch (error) {
          console.error("Error submitting contact form:", error);
          throw new Error("Erro ao enviar mensagem. Tente novamente.");
        }
      }),
    list: adminProcedure.query(() => getAllContactSubmissions()),
    markAsRead: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        await markContactAsRead(input.id);
        return { success: true };
      }),
  }),
});

export type AppRouter = typeof appRouter;

