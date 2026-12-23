export default function DetalhesProdutoPage({ params }: { params: { produtoId: string } }) {
    const produtoId = params.produtoId;
    return (
        <>
            <h1>Detalhes do Produto {produtoId}</h1>
        </>
    )
}