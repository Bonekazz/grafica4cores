async function getTopProducts() {
  return {
    topProducts: [
      { name:"Camisa Simples Manga Curta", slug: "camisa-simples-manga-curta", price: 10, min_price: 50, min_quant: 5, measurement: "und", step: 1, thumb:"" },
      { name:"Cartão de Visita 4x4", slug: "cartao-de-visita-4x4", price: 10, min_price: 50, min_quant: 5, measurement: "und", step: 100, thumb:"" },
      { name:"Lona para Divulgação", slug: "lona-para-divulgacao", price: 20, min_price: 100, min_quant: 5, measurement: "m²", step: null, thumb:"" },
      { name:"Uniforme Esportivo", slug: "uniformne-esportivo", price: 30, min_price: 150, min_quant: 5, measurement: "und", step: 1, thumb:"" },
    ], 
    error: null
  }
}

export async function TopProducts() {

  const { topProducts } = await getTopProducts();

  return (
    <div className="flex flex-col gap-14">
    { topProducts && topProducts.map((prod, i) => (
      <a href={"/p/" + prod.slug} target="_self" key={i} className="flex flex-col">
        <div className="w-full h-[300px] rounded-xl bg-zinc-300"></div>
        <p className="text-[1.6rem] font-bold mt-3">{prod.name}</p>
        <p className="text-[1.5rem]">a partir de</p>
        <p className="text-[1.8rem] font-medium">R$ {prod.min_price}</p>
      </a>
    ))}
    </div>
  )
}
