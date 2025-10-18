import * as path from "node:path"
import { PrismaLibSQL } from "@prisma/adapter-libsql"
import { PrismaClient } from "./generated/prisma/client"

const url = `file:${path.join(import.meta.dirname, "../prisma/dev.sqlite")}`

const adapter = new PrismaLibSQL({
  url,
})
export const db = new PrismaClient({
  adapter,
  log: [{ emit: "stdout", level: "query" }],
})
