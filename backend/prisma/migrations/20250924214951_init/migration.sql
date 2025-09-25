/*
  Warnings:

  - A unique constraint covering the columns `[author]` on the table `Testimonial` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "Testimonial_author_key" ON "Testimonial"("author");
