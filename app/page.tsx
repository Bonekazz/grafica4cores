import { TopProducts } from "./components/TopProducts";

export default async function Home() {

  return (
    <div className="w-full h-full flex flex-col items-center px-5">

      {/** Hero Promotion banners Section **/}
      <section className="w-full mt-8">
        <div className="w-full rounded-xl h-[150px] bg-zinc-300"></div>
      </section>

      {/** Top Products Section **/}
      <section className="w-full flex flex-col gap-3 mt-8">
        <h1 className="text-[1.9rem]">Mais Vendidos</h1>
        <TopProducts />
      </section>

      <footer></footer>

    </div>
  );
}
