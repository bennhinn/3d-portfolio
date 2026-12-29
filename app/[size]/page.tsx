import Site from "../../components/Site";
import { measure, pick, vars, type Size } from "../../lib/fit";

export const dynamicParams = false;
export const generateStaticParams = () => [{ size: "desktop" }, { size: "phone" }];

export default async function Page({ params }: { params: Promise<{ size: Size }> }) {
  const { size } = await params;
  // runs before the first paint, so the page never jumps into place
  const early = `(()=>{const pick=${pick},measure=${measure},vars=${vars};
const r=document.documentElement,a=innerWidth,b=innerHeight,v=vars(measure("${size}",a,b));
for(const n in v)r.style.setProperty(n,v[n]);if(pick(a,b)!=="${size}")r.classList.add("wait")})()`;
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: early }} />
      <Site size={size} />
    </>
  );
}
