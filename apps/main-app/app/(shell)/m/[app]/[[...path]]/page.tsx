import { MICRO_APPS } from "../../_config";
import IframeHost from "./IframeHost";

export default function MicroAppPage({
  params,
}: {
  params: { app: string; path?: string[] };
}) {
  const conf = MICRO_APPS[params.app as keyof typeof MICRO_APPS];
  if (!conf) {
    return (
      <div className="p-6">
        <h2 className="text-xl font-semibold">Unknown app: {params.app}</h2>
        <p className="text-muted-foreground">Add it in app/(shell)/m/_config.ts</p>
      </div>
    );
  }

  const subPath = "/" + (params.path?.join("/") ?? "");
  const src = conf.origin + subPath; // مثال: http://127.0.0.1:3002/xyz

  return <IframeHost app={params.app} src={src} />;
}
