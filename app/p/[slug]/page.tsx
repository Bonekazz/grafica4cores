import { ProductImageSlider } from "@/app/components/ProductImageSlider";
import { createWhatsAppLink } from "@/app/lib/utils";
import { headers } from "next/headers";

async function getOrigin(): Promise<string> {
  const h = await headers();
  const proto = h.get("x-forwarded-proto") ?? "https";
  const host = h.get("host") ?? "localhost:3000";
  return `${proto}://${host}`;
}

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

interface Props {
  params: Promise<{ slug: string }>
}
export default async function ProductPage({ params }: Props) {

  const { product } = await getProductBySlug();

  const origin = await getOrigin();
  const slug = (await params).slug;
  const currentUrl = `${origin}/p/${slug}`;

  const message = `
  ${currentUrl}

  Olá gostei deste produto e quero saber mais informações/fazer um orçamento.
  `

  return (
    <div className="w-full h-full">
      <main className="w-full px-5 mt-8 pb-[5em]">
        
        {/** IMAGE SLIDER **/}
        <section>
          <ProductImageSlider />
        </section>

        {/** PRODUCT NAME **/}
        <h1 className="text-[1.8rem]">{ product.name }</h1>

        <div>
          <p className="text-sm">pedido mínimo</p>
          <p className="text-[2.5rem] font-bold mt-[-10px]">R$ {product.price}<span className="text-[1.2rem] font-normal">/{product.min_quant} {product.measurement}</span></p>
        </div>

        {/** PRODUCT DESCRIPTION **/}
        <section>
          <p>{product.description}</p>
        </section>

        {/** PRICE COMPONENT (FIXED TO THE BOTTOM) **/}
        <div className="w-full py-5 absolute bottom-0 left-0 px-5 flex flex-col gap-4 bg-white border-t border-t-zinc-300">
          <a href={createWhatsAppLink(message, "5584988579269")} className="w-full py-4 px-5 bg-black text-white rounded-full text-[1.8rem] text-center">Pedir no Whatsapp</a>
        </div>

      </main>

      {/** RELATED PRODUCTS **/}
      <section></section>

    </div>
  );
}
