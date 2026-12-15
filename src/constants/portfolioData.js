import FacebookIcon from "@mui/icons-material/Facebook";
import GitHubIcon from "@mui/icons-material/GitHub";
import InstagramIcon from "@mui/icons-material/Instagram";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import csharpicon from "devicon/icons/csharp/csharp-original.svg";
import dotnetcoreicon from "devicon/icons/dotnetcore/dotnetcore-original.svg";
import giticon from "devicon/icons/git/git-original.svg";
import javascripticon from "devicon/icons/javascript/javascript-original.svg";
import muiicon from "devicon/icons/materialui/materialui-original.svg";
import postgresqlicon from "devicon/icons/postgresql/postgresql-original.svg";
import postmanicon from "devicon/icons/postman/postman-original.svg";
import reacticon from "devicon/icons/react/react-original.svg";
import reduxicon from "devicon/icons/redux/redux-original.svg";
import tortoiseIcon from "devicon/icons/tortoisegit/tortoisegit-original.svg";
import html5Icon from "devicon/icons/html5/html5-original.svg";
import css3Icon from "devicon/icons/css3/css3-original.svg";
import firebirdSQLIcon from "devicon/icons/firebird/firebird-original.svg";
import nginxIcon from "devicon/icons/nginx/nginx-original.svg";
import redisIcon from "devicon/icons/redis/redis-original.svg";
import vsCodeIcon from "devicon/icons/vscode/vscode-original.svg";
import visualStudioIcon from "devicon/icons/visualstudio/visualstudio-original.svg";
import dbeaverIcon from "devicon/icons/dbeaver/dbeaver-original.svg";

export const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#project" },
  { label: "Qualification", href: "#qualification" },
  { label: "Skills", href: "#skills" },
];

export const TECH_STACK = [
  { label: "ASP.NET Core", icon: dotnetcoreicon },
  { label: "C#", icon: csharpicon },
  { label: "React.js", icon: reacticon },
  { label: "Redux", icon: reduxicon },
  { label: "JavaScript", icon: javascripticon, css: { borderRadius: "20%" } },
  { label: "HTML5", icon: html5Icon },
  { label: "CSS3", icon: css3Icon },
  { label: "Postman", icon: postmanicon },
  { label: "PostgreSQL", icon: postgresqlicon },
  { label: "FirebirdSQL", icon: firebirdSQLIcon },
  { label: "DBeaver", icon: dbeaverIcon },
  { label: "GIT", icon: giticon },
  { label: "TortoiseSVN", icon: tortoiseIcon },
  { label: "Material UI", icon: muiicon },
  { label: "Nginx", icon: nginxIcon },
  { label: "Redis", icon: redisIcon },
  { label: "Visual Studio Code", icon: vsCodeIcon },
  { label: "Visual Studio", icon: visualStudioIcon },
];

export const SOCIAL_LINKS = [
  {
    label: "Github",
    className: "orbit1-circle",
    url: "https://github.com/ashuBajpai999/",
    icon: GitHubIcon,
  },
  {
    label: "LinkedIn",
    className: "orbit4-circle",
    url: "https://in.linkedin.com/in/ashutosh-bajpai-6b8baa152",
    icon: LinkedInIcon,
  },
  {
    label: "Instagram",
    className: "orbit3-circle",
    url: "https://instagram.com/surya9870/",
    icon: InstagramIcon,
  },
  {
    label: "Facebook",
    className: "orbit2-circle",
    url: "https://m.facebook.com/profile.php/?id=100004580445865&name=xhp_nt__fb__action__open_user",
    icon: FacebookIcon,
  },
];
