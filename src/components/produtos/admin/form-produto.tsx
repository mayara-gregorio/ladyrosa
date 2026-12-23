"use client"
import { startTransition, useActionState, useState } from "react"
import Link from "next/link"
import { ImagePlus, Plus, Trash2 } from "lucide-react"
import { criarProduto } from "@/actions/admin/produtos"
import { gerarSlug } from "@/lib/slug"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

type Categoria = { id: number; nome: string }

const estiloCampo = "w-full rounded-md border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"

function Campo({ label, erro, children }: { label: string; erro?: string; children: React.ReactNode }) {
    return (
        <label className="flex flex-col gap-1.5 text-sm">
            <span className="font-medium">{label}</span>
            {children}
            {erro && <span className="text-destructive text-xs">{erro}</span>}
        </label>
    )
}

function Secao({ titulo, children }: { titulo: string; children: React.ReactNode }) {
    return (
        <section className="bg-card border rounded-lg p-5 space-y-4">
            <h2 className="text-title font-semibold">{titulo}</h2>
            {children}
        </section>
    )
}

export function FormProduto({ categorias }: { categorias: Categoria[] }) {
    const [estado, acao, pendente] = useActionState(criarProduto, {})
    const [slug, setSlug] = useState("")
    const [slugEditado, setSlugEditado] = useState(false)
    const [previas, setPrevias] = useState<string[]>([])
    const [variacoes, setVariacoes] = useState<number[]>([])

    const erros = estado.campos ?? {}

    function enviar(evento: React.FormEvent<HTMLFormElement>) {
        evento.preventDefault()
        const dados = new FormData(evento.currentTarget)
        startTransition(() => acao(dados))
    }

    function escolherImagens(evento: React.ChangeEvent<HTMLInputElement>) {
        const arquivos = Array.from(evento.target.files ?? [])
        setPrevias(arquivos.map(arquivo => URL.createObjectURL(arquivo)))
    }

    if (categorias.length === 0) {
        return (
            <div className="bg-card border rounded-lg p-6 text-sm space-y-2">
                <p>Cadastre pelo menos uma categoria antes de criar produtos.</p>
                <Link href="/admin/categorias" className="text-primary font-medium hover:underline">
                    Ir para categorias
                </Link>
            </div>
        )
    }

    return (
        <form onSubmit={enviar} className="space-y-6">
            <Secao titulo="Informações básicas">
                <Campo label="Título" erro={erros.titulo}>
                    <Input
                        name="titulo"
                        required
                        placeholder="Vestido Floral Midi"
                        onChange={evento => !slugEditado && setSlug(gerarSlug(evento.target.value))}
                    />
                </Campo>

                <Campo label="Slug (endereço da página)" erro={erros.slug}>
                    <Input
                        name="slug"
                        required
                        value={slug}
                        onChange={evento => {
                            setSlugEditado(true)
                            setSlug(gerarSlug(evento.target.value))
                        }}
                    />
                    <span className="text-xs text-muted-foreground">ladyrosa.com.br/produtos/{slug || "..."}</span>
                </Campo>

                <Campo label="Descrição" erro={erros.descricao}>
                    <textarea name="descricao" rows={5} className={estiloCampo} />
                </Campo>

                <div className="grid sm:grid-cols-3 gap-4">
                    <Campo label="Categoria" erro={erros.categoria_id}>
                        <select name="categoria_id" required defaultValue="" className={estiloCampo}>
                            <option value="" disabled>Selecione</option>
                            {categorias.map(categoria => (
                                <option key={categoria.id} value={categoria.id}>{categoria.nome}</option>
                            ))}
                        </select>
                    </Campo>
                    <Campo label="Marca" erro={erros.marca}>
                        <Input name="marca" />
                    </Campo>
                    <Campo label="SKU (código interno)" erro={erros.sku}>
                        <Input name="sku" />
                    </Campo>
                </div>
            </Secao>

            <Secao titulo="Fotos">
                <label className="flex flex-col items-center justify-center gap-2 border-2 border-dashed rounded-lg p-6 cursor-pointer hover:bg-muted text-sm text-muted-foreground">
                    <ImagePlus className="size-8 text-primary" />
                    Clique para escolher as fotos (a primeira será a capa)
                    <input name="imagens" type="file" accept="image/*" multiple className="sr-only" onChange={escolherImagens} />
                </label>
                {erros.imagens && <p className="text-destructive text-xs">{erros.imagens}</p>}
                {previas.length > 0 && (
                    <div className="flex gap-3 flex-wrap">
                        {previas.map((previa, i) => (
                            <div key={previa} className="relative">
                                <img src={previa} alt="" className="size-24 object-cover rounded-md border" />
                                {i === 0 && (
                                    <span className="absolute bottom-1 left-1 bg-primary text-primary-foreground text-[10px] rounded px-1.5">
                                        Capa
                                    </span>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </Secao>

            <Secao titulo="Preço e estoque">
                <div className="grid sm:grid-cols-3 gap-4">
                    <Campo label="Preço (R$)" erro={erros.preco}>
                        <Input name="preco" type="number" step="0.01" min="0" required />
                    </Campo>
                    <Campo label="Preço antigo (R$)" erro={erros.preco_antigo}>
                        <Input name="preco_antigo" type="number" step="0.01" min="0" placeholder="Opcional" />
                    </Campo>
                    <Campo label="Estoque" erro={erros.estoque}>
                        <Input name="estoque" type="number" min="0" step="1" defaultValue="0" required />
                    </Campo>
                </div>
            </Secao>

            <Secao titulo="Variações (tamanho e cor)">
                <p className="text-sm text-muted-foreground">
                    Se o produto tiver tamanhos ou cores, cadastre cada combinação com o seu estoque.
                </p>
                {variacoes.map(chave => (
                    <div key={chave} className="grid grid-cols-[1fr_1fr_100px_auto] gap-3 items-end">
                        <Campo label="Tamanho">
                            <Input name="variacao_tamanho" placeholder="P, M, G, 38..." />
                        </Campo>
                        <Campo label="Cor">
                            <Input name="variacao_cor" placeholder="Rosa" />
                        </Campo>
                        <Campo label="Estoque">
                            <Input name="variacao_estoque" type="number" min="0" step="1" defaultValue="0" />
                        </Campo>
                        <button
                            type="button"
                            onClick={() => setVariacoes(lista => lista.filter(item => item !== chave))}
                            className="h-9 px-2 text-muted-foreground hover:text-destructive"
                        >
                            <Trash2 className="size-4" />
                        </button>
                    </div>
                ))}
                {erros.variacoes && <p className="text-destructive text-xs">{erros.variacoes}</p>}
                <Button type="button" variant="outline" onClick={() => setVariacoes(lista => [...lista, Date.now()])}>
                    <Plus className="size-4" />
                    Adicionar variação
                </Button>
            </Secao>

            <Secao titulo="Entrega (usado no cálculo do frete)">
                <div className="grid sm:grid-cols-4 gap-4">
                    <Campo label="Peso (kg)" erro={erros.peso_kg}>
                        <Input name="peso_kg" type="number" step="0.001" min="0" defaultValue="0.3" required />
                    </Campo>
                    <Campo label="Largura (cm)" erro={erros.largura_cm}>
                        <Input name="largura_cm" type="number" step="0.1" min="0" defaultValue="20" required />
                    </Campo>
                    <Campo label="Altura (cm)" erro={erros.altura_cm}>
                        <Input name="altura_cm" type="number" step="0.1" min="0" defaultValue="5" required />
                    </Campo>
                    <Campo label="Comprimento (cm)" erro={erros.comprimento_cm}>
                        <Input name="comprimento_cm" type="number" step="0.1" min="0" defaultValue="25" required />
                    </Campo>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                    <Campo label="Garantia" erro={erros.garantia}>
                        <Input name="garantia" placeholder="30 dias contra defeitos" />
                    </Campo>
                    <Campo label="Política de troca" erro={erros.politica_devolucao}>
                        <Input name="politica_devolucao" placeholder="Troca em até 7 dias" />
                    </Campo>
                </div>
            </Secao>

            <Secao titulo="Exibição">
                <label className="flex items-center gap-2 text-sm">
                    <input type="checkbox" name="ativo" defaultChecked className="size-4 accent-primary" />
                    Produto ativo (aparece na loja)
                </label>
                <label className="flex items-center gap-2 text-sm">
                    <input type="checkbox" name="destaque" className="size-4 accent-primary" />
                    Mostrar nos destaques da página inicial
                </label>
            </Secao>

            {estado.erro && <p className="text-sm text-destructive">{estado.erro}</p>}

            <div className="flex gap-3 justify-end">
                <Link href="/admin/produtos" className="h-10 px-4 flex items-center rounded-md border text-sm">
                    Cancelar
                </Link>
                <Button type="submit" disabled={pendente}>
                    {pendente ? "Salvando..." : "Salvar produto"}
                </Button>
            </div>
        </form>
    )
}
