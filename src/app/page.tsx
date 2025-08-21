import {Table, TableBody, TableCell, TableHead, TableHeader, TableRow} from "@/components/ui/table";
import {Button} from "@/components/ui/button";
import {CircleQuestionMark, PlusCircle} from "lucide-react";
import {
    Dialog, DialogTrigger
} from "@/components/ui/dialog";
import {ProductsFilters} from "@/components/products-filters";
import {CreateProductDialog} from "@/components/create-product-dialog";
import Link from "next/link";

export default function Home() {
  return (
      <div className='p-6 max-w-4xl mx-auto space-y-4'>
          <h1 className="text-3xl font-bold">Produtos</h1>

          <div className='flex items-center justify-between'>
              <ProductsFilters/>

              <Dialog>
                  <DialogTrigger asChild>
                      <Button>
                          <PlusCircle className="w-4 h-4 mr-2" />
                          Novo produto
                      </Button>
                  </DialogTrigger>

                  <CreateProductDialog />
              </Dialog>
          </div>

          <div className='border rounded-lg p-2'>
              <Table>
                <TableHeader>
                    <TableHead>ID</TableHead>
                    <TableHead>Produto</TableHead>
                    <TableHead>Preço</TableHead>
                </TableHeader>
                  <TableBody>
                      {Array.from({ length: 5 }).map((_, i) => {
                          return (
                              <TableRow key={i}>
                                  <TableCell className='p-4'>{i}</TableCell>
                                  <TableCell className='p-4'>Produto {i + 1}</TableCell>
                                  <TableCell className='p-4'>R$ {(i + 1) * 10}</TableCell>
                              </TableRow>
                          )
                      })}
                  </TableBody>
              </Table>
          </div>

          <Link href="/exemplos">
              <Button type="button" variant="outline">
                  <CircleQuestionMark className="w-4 h-4 mr-2" />
                  Página com outros exemplos de Shadcn-UI
              </Button>
          </Link>
      </div>
  );
}
