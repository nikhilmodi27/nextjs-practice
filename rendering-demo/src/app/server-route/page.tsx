import { serverSideFunction } from "@/utils/server-utils";

export default function ServerRoutePage() {
    const result = serverSideFunction();
    console.log("🚀 ~ ServerRoutePage ~ result:", result)
  return <div>Server Route Page {result}</div>;
}
