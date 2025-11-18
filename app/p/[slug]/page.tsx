async function getProductBySlug() {
  return {
    product: {
      id: "123",
      name: "Cartão de Visita 4x4",
      price: 20,
      min_price: 100,
      min_quant: 5,
      step: 100,
      measurement: "und",
      description: "esse adesivo é bom esse adesivo é bom esse adesivo é bom esse adesivo é bom esse adesivo é bom esse adesivo é bom esse adesivo é bom esse adesivo é bom esse adesivo é bom esse adesivo é bom esse adesivo é bom esse adesivo é bom esse adesivo é bom esse adesivo é bom esse adesivo é bom",
      images: [],
      tags: []
    },
    error: null
  }
}

export default async function ProductPage() {

  const { product } = await getProductBySlug();

  return (
    <div className="w-full h-full">
      <main className="w-full px-5 mt-8">
        
        {/** IMAGE SLIDER **/}
        <section>
          <div className="w-full h-[300px] rounded-lg bg-zinc-300"></div>
        </section>

        {/** PRODUCT NAME **/}
        <h1 className="text-[1.8rem]">{ product.name }</h1>

        <div>
          <p>mínimo de {product.min_quant}{product.measurement} por</p>
          <p className="text-[2rem] font-bold">R$ {product.price}</p>
        </div>

        {/** PRODUCT DESCRIPTION **/}
        <section>
          <p>{product.description}</p>
        </section>

        {/** PRICE COMPONENT (FIXED TO THE BOTTOM) **/}
        <div className="w-full py-5 absolute bottom-0 left-0 px-5 flex flex-col gap-4 bg-white border-t border-t-zinc-300">
          <button className="w-full py-4 px-5 bg-black text-white rounded-full text-[1.8rem]">Pedir no Whatsapp</button>
        </div>

      </main>

      {/** RELATED PRODUCTS **/}
      <section></section>

    </div>
  );
}
