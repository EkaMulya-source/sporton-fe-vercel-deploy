import Image from "next/image";
import { FiPlus } from "react-icons/fi";
import Button from "../ui/button";
import Link from "next/link";

const producsList = [
    {
        name: "Sporton Product1",
        category: "Running",
        price: 450000,
        imgUrl: "product-1.png",
    },
    {
        name: "Sporton Product2",
        category: "Running",
        price: 250000,
        imgUrl: "product-2.png",
    },
    {
        name: "Sporton Product3",
        category: "Running",
        price: 105000,
        imgUrl: "product-3.png",
    },
    {
        name: "Sporton Product4",
        category: "Running",
        price: 252000,
        imgUrl: "product-4.png",
    },
    {
        name: "Sporton Product5",
        category: "Running",
        price: 239000,
        imgUrl: "product-5.png",
    },
    {
        name: "Sporton Product6",
        category: "Running",
        price: 550000,
        imgUrl: "product-6.png",
    },
]

const ProductsSection = () => {
    return (
        <section id="product-section" className="container mx-auto mt-32">
                <h2 className="text-center font-bold text-4xl italic mb-11">
                    <span className="text-primary">OUR </span>PRODUCT
                </h2>
                <div className="grid grid-cols-4 gap-5">
                {
                    producsList.map((product, index) => (
                        <Link href="#" key={index} className="p-1.5 bg-white hover:drop-shadow-xl duration-300">
                            <div className="bg-primary-light aspect-square w-full flex justify-center items-center relative"> 
                                <Image src={`/images/products/${product.imgUrl}`} alt={product.name} width={300} height={300} className="aspect-square object-contain"/>
                                <Button className="w-10 h10 p-2! absolute right-3 top-3">
                                    <FiPlus size={24}/>
                                </Button>
                            </div>
                            <h3 className="font-medium text-lg mb-1.5 mt-4">
                                {product.name}
                            </h3>
                            <div className="flex justify-between">
                                <div className="text-gray-500 mb-8">
                                    {product.category}
                                </div>
                                <div className="text-primary font-medium">
                                    {
                                        Intl.NumberFormat("id-ID", {
                                            style: "currency",
                                            currency: "IDR",
                                            maximumSignificantDigits: 3,
                                        }).format(product.price)
                                    }
                                </div>
                            </div>

                        </Link>
                    )
                    )
                }
            </div>
        </section>
    )
}

export default ProductsSection;