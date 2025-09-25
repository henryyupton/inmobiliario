-- AlterTable
ALTER TABLE "SiteSettings" ADD COLUMN "contactFormErrorMessage" TEXT;
ALTER TABLE "SiteSettings" ADD COLUMN "contactFormFields" TEXT;
ALTER TABLE "SiteSettings" ADD COLUMN "contactFormSubtitle" TEXT;
ALTER TABLE "SiteSettings" ADD COLUMN "contactFormSuccessMessage" TEXT;
ALTER TABLE "SiteSettings" ADD COLUMN "contactFormTitle" TEXT;

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_BlogPost" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "title" TEXT NOT NULL,
    "author" TEXT NOT NULL,
    "date" TEXT NOT NULL,
    "excerpt" TEXT NOT NULL,
    "imageUrl" TEXT NOT NULL,
    "content" TEXT NOT NULL,
    "published" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);
INSERT INTO "new_BlogPost" ("author", "content", "createdAt", "date", "excerpt", "id", "imageUrl", "title", "updatedAt") SELECT "author", "content", "createdAt", "date", "excerpt", "id", "imageUrl", "title", "updatedAt" FROM "BlogPost";
DROP TABLE "BlogPost";
ALTER TABLE "new_BlogPost" RENAME TO "BlogPost";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
