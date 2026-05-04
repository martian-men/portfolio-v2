-- CreateTable
CREATE TABLE "famous_phrases" (
    "id" SERIAL NOT NULL,
    "author" VARCHAR(100) NOT NULL,
    "phrase" VARCHAR(200) NOT NULL,

    CONSTRAINT "famous_phrases_pkey" PRIMARY KEY ("id")
);
