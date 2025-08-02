import Link from "next/link";
import Image from "next/image";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

interface IconDatabaseProps {
  [key: string]: {
    src: string;
    alt: string;
  };
}

interface ItemsProps {
  title: string;
  url: string;
  icon: string;
}

const iconDatabase: IconDatabaseProps = {
  openai: {
    src: "/icon/openai.svg",
    alt: "OpenAI Logo",
  },
  excel: {
    src: "/icon/excel.svg",
    alt: "Excel Icon",
  },
  instagram: {
    src: "/icon/instagram.svg",
    alt: "Instagram Icon",
  },
  powerpoint: {
    src: "/icon/powerpoint.svg",
    alt: "PowerPoint Icon",
  },
  windows: {
    src: "/icon/windows.svg",
    alt: "Windows 11 logo",
  },
  word: {
    src: "/icon/word.svg",
    alt: "Word icon",
  }
}

const items: ItemsProps[] = [
  {
    title: "Práce s PC",
    url: "#windows",
    icon: "windows",
  },
  {
    title: "Microsoft Word",
    url: "#word",
    icon: "word",
  },
  {
    title: "Microsoft Excel",
    url: "#excel",
    icon: "excel",
  },
  {
    title: "Microsoft PowerPoint",
    url: "#powerpoint",
    icon: "powerpoint",
  },
  {
    title: "Práce s AI",
    url: "#ai",
    icon: "openai",
  },
  {
    title: "Sociální sítě",
    url: "#social",
    icon: "instagram",
  },
]

export default function AppSidebar() {
  return (
    <Sidebar>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Školení</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map(item => (
                <SidebarMenuItem key={item.url}>
                  <Link href={item.url}>
                    <SidebarMenuButton>
                      <div className="w-6 h-6 flex items-center justify-center">
                        <Image
                          src={iconDatabase[item.icon].src}
                          alt={iconDatabase[item.icon].alt}
                          width={16}
                          height={16}
                          className="object-contain"
                        />
                      </div>
                      <span>{item.title}</span>
                    </SidebarMenuButton>
                  </Link>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  )
}