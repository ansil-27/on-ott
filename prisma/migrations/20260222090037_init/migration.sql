/*
  Warnings:

  - You are about to drop the `topRated` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropTable
DROP TABLE "topRated";

-- CreateTable
CREATE TABLE "TopRated" (
    "id" SERIAL NOT NULL,
    "title" TEXT NOT NULL,
    "genre" TEXT NOT NULL,
    "image" TEXT NOT NULL,
    "cast" TEXT NOT NULL,
    "crew" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "platform" TEXT NOT NULL,
    "language" TEXT NOT NULL,
    "rating" DOUBLE PRECISION NOT NULL,

    CONSTRAINT "TopRated_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "TopRated_title_key" ON "TopRated"("title");
