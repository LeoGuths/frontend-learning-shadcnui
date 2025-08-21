"use client";

import {Button} from "@/components/ui/button";
import {Search} from "lucide-react";
import {useForm} from "react-hook-form";
import {z} from "zod";
import {Input} from "@/components/ui/input";
import {zodResolver} from "@hookform/resolvers/zod";

const productsFiltersSchema = z.object({
    id: z.string(),
    name: z.string()
})

type ProductsFiltersSchema = z.infer<typeof productsFiltersSchema>

export function ProductsFilters() {
    const { register, handleSubmit } = useForm<ProductsFiltersSchema>({
        resolver: zodResolver(productsFiltersSchema)
    })

    function handleFilterProducts(data: ProductsFiltersSchema) {
        console.log(data)
    }

  return (
      <form onSubmit={handleSubmit(handleFilterProducts)} className='flex items-center gap-2'>
          <Input placeholder="ID do pedido" {...register('id')} />
          <Input placeholder="Nome do pedido" {...register('name')} />

          <Button type="submit" variant="link">
              <Search className="w-4 h-4 mr-2" />
              Filtrar resultados
          </Button>
      </form>
  );
}