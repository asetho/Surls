import { env } from "@/lib/env";
import { getExternalProviderConfig } from "@/lib/external-provider-settings";
import { handleOidcBackchannelLogout } from "@/lib/oidc-logout";

export async function POST(request: Request, { params }: { params: Promise<{ provider: string }> }) {
  const { provider } = await params;
  const config = provider === env.OIDC_BACKCHANNEL_LOGOUT_PROVIDER ? await getExternalProviderConfig(provider) : null;
  return handleOidcBackchannelLogout(request, config);
}
