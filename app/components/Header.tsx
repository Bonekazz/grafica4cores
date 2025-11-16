import { MobileHeaderNav } from "./MobileHeaderNav";

async function getCategories(): Promise<{categories: any, error: any}> {
  return { 
    categories: [
      { name: "Camisas", slug: "camisas" },
      { name: "Adesivos", slug: "adesivos" },
      { name: "Banners e Lonas", slug: "banners-e-lonas" },
    ],
    error: null 
  };
}
export async function Header() {
  const { categories } = await getCategories();

  return (
    <header className="w-full py-2 flex justify-between px-5">
      <a href="/" className="w-20 h-[30px] rounded-sm bg-zinc-300"></a> {/** LOGO **/}
      <nav>
        <div className="md:hidden">  {/** MOBILE **/}
          <MobileHeaderNav categories={categories || undefined}/>
        </div>
      </nav>
    </header>
  )
}
