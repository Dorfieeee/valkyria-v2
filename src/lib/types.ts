import z from "zod"


const fileMetadataSchema = z.object({
  name: z.string(),
  size: z.number(),
  type: z.string(),
  lastModified: z.number(),
});

const fileSchema = z.object({
  icon: z.union([
    z.instanceof(File),
    fileMetadataSchema,
  ]).optional(),
});

export const TeamSchema = z.object({
  name: z.string(),
  tag: z.string(),
  country: z.string().optional(),
  icon: z.string().optional(),
  discordInvite: z.url().optional(),
  website: z.url().optional(),
  active: z.boolean(),
  established: z.number().optional(),
});

export type Team = z.infer<typeof TeamSchema>

export const TeamRequestSchema = z.object({
  name: z.string(),
  tag: z.string(),
  country: z.string(),
  icon: z.union([fileMetadataSchema, fileSchema]).optional(), // icon: File | FileMetadata | undefined
  discordInvite: z.string(),
  website: z.string(),
  active: z.boolean(),
  established: z.string(),
});

export type TeamOnSubmit = z.infer<typeof TeamRequestSchema>