ALTER TABLE "Session" ADD COLUMN "oidcSessionKey" TEXT;
CREATE INDEX "Session_oidcSessionKey_idx" ON "Session"("oidcSessionKey");

CREATE TABLE "OidcLogoutRevocation" (
    "sessionKey" TEXT NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "OidcLogoutRevocation_pkey" PRIMARY KEY ("sessionKey")
);
CREATE INDEX "OidcLogoutRevocation_expiresAt_idx" ON "OidcLogoutRevocation"("expiresAt");
