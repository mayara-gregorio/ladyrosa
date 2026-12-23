import { Suspense } from "react"
import { Header, HeaderCarregando } from "@/components/header/header"

export default function AppLayout({ children }: LayoutProps<"/">) {
    return (
        <>
            <Suspense fallback={<HeaderCarregando />}>
                <Header />
            </Suspense>
            {children}
        </>
    )
}