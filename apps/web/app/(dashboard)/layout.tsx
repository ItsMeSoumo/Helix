import { Dashboardlayout } from "@/modules/dashboard/ui/layouts/dashboard-layout"

const Layout = ({children}: {children: React.ReactNode}) => {
    return (
        <Dashboardlayout>
            {children}
        </Dashboardlayout>
    )
}

export default Layout