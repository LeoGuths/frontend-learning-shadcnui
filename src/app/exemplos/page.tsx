import {Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle} from "@/components/ui/card";
import {Accordion, AccordionContent, AccordionItem, AccordionTrigger} from "@/components/ui/accordion";
import {Avatar, AvatarFallback, AvatarImage} from "@/components/ui/avatar";
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue,} from "@/components/ui/select";
import {Button} from "@/components/ui/button";
import {ArrowLeft} from "lucide-react";
import Link from "next/link";

export default function Exemplos() {
    return (
        <div className='w-full min-h-screen flex items-center justify-center bg-slate-950'>
            <Card className="w-full max-w-2xl">
                <CardHeader>
                    <Avatar>
                        <AvatarImage src="https://avatars.githubusercontent.com/u/68387621?v=4" />
                        <AvatarFallback>LG</AvatarFallback>
                    </Avatar>

                    <div className="flex items-center justify-between gap-3">
                        <div>

                            <CardTitle>Shadcn/UI</CardTitle>
                            <CardDescription>
                                Exemplo de como utilizar o Shadcn/UI com Next.js e TailwindCSS
                            </CardDescription>
                        </div>

                        <Link href="/">
                            <Button variant="outline" size="sm">
                                <ArrowLeft className="w-4 h-4 mr-2" />
                                Voltar
                            </Button>
                        </Link>

                        <Select>
                            <SelectTrigger className="w-[180px]">
                                <SelectValue placeholder="Theme"/>
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="light">Light</SelectItem>
                                <SelectItem value="dark">Dark</SelectItem>
                                <SelectItem value="system">System</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </CardHeader>
                <CardContent className='border border-t-1 py-5 space-y-3'>
                    <Accordion type="single" collapsible>
                        <AccordionItem value="item-1">
                            <AccordionTrigger>Segundo exemplo?</AccordionTrigger>
                            <AccordionContent>
                                <a href="">Ratachorrocavalossauro</a>
                            </AccordionContent>
                        </AccordionItem>
                    </Accordion>

                </CardContent>
                <CardFooter>
                    Rodapé do Card
                </CardFooter>
            </Card>
        </div>
    );
}