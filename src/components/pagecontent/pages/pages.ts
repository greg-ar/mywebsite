import WelcomePage from './WelcomePage/WelcomePage'
import WorksPage from './WorksPage/WorksPage'
import ContactPage from './ContactPage/ContactPage'

type Page = {
    label: string;
    id: string;
    rt: string;
    element: React.ComponentType;
}


export const pages :Page[] = [
    {label:'Welcome', id:'welcome', rt:'/',element:WelcomePage},
    {label:'Previous Commissions', id:'myworks', rt:'/myworks', element:WorksPage  },
    {label:'Contact Me', id:'contact', rt:'/contact', element:ContactPage}
]