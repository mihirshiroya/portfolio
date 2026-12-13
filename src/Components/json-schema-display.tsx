import { motion, spring } from "framer-motion"
import {
    User,
    Mail,
    Phone,
    MapPin,
    Briefcase,
    Calendar,
    Globe,
    Github,
    Linkedin,
} from "lucide-react"


const iconMap = {
    user: <User className="w-5 h-5" />,
    mail: <Mail className="w-5 h-5" />,
    phone: <Phone className="w-5 h-5" />,
    location: <MapPin className="w-5 h-5" />,
    briefcase: <Briefcase className="w-5 h-5" />,
    calendar: <Calendar className="w-5 h-5" />,
    globe: <Globe className="w-5 h-5" />,
    github: <Github className="w-5 h-5" />,
    linkedin: <Linkedin className="w-5 h-5" />,
} as const

type IconName = keyof typeof iconMap

interface SchemaProperty {
    type: string
    value: string
    icon: IconName
    format?: string
}

interface PersonalSchema {
    $schema: string
    title: string
    type: string
    properties: Record<string, SchemaProperty>
    skills: string[]
    languages: string[]
}


const personalSchema: PersonalSchema = {
    $schema: "https://json-schema.org/draft/2020-12/schema",
    title: "Personal Profile",
    type: "object",
    properties: {
        name: { type: "string", value: "Mihir Shiroya", icon: "user" },
        email: { type: "string", format: "email", value: "mihirshiroya785@example.com", icon: "mail" },
        phone: { type: "string", value: "97269 30172", icon: "phone" },
        occupation: { type: "string", value: "Full Stack Developer", icon: "briefcase" },
        experience: { type: "string", value: "2 months", icon: "calendar" },
        github: { type: "string", value: "github.com/mihirshiroya", icon: "github" },
        linkedin: { type: "string", value: "https://www.linkedin.com/in/mihir-shiroya/", icon: "linkedin" },
    },
    skills: ["React", "TypeScript", "Node.js", "Python", "AWS", "GraphQL"],
    languages: ["English", "Spanish", "French"],
}


const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.08, delayChildren: 0.2 },
    },
}

const itemVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: { type: spring, stiffness: 100, damping: 12 },
    },
}

const tagVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: { type: spring, stiffness: 200, damping: 15 },
    },
}


export function JsonSchemaDisplay() {
    const properties = Object.entries(personalSchema.properties)

    return (
        <div className="max-w-4xl mx-auto">

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="relative"
            >
                <div className="absolute -inset-1 bg-transparent rounded-3xl blur-xl opacity-50" />

                <div className="relative border border-border rounded-2xl overflow-hidden shadow-2xl">
                    <div className="flex items-center gap-2 px-4 py-3 bg-muted/50 border-b border-border">
                        <div className="flex gap-1.5">
                            <div className="w-3 h-3 rounded-full border border-primary bg-red-600"></div>

                            <svg className="w-3 h-3 stroke-primary fill-yellow-400" viewBox="0 0 100 100" strokeWidth="4">
                                <polygon points="50 10, 10 90, 90 90" />
                            </svg>


                            <div className="w-3 h-3 border border-primary bg-green-500"></div>
                        </div>
                        <span className="text-sm font-semibold text-primary font-mono ml-2">
                            profile.schema.json
                        </span>
                    </div>

                    <div className="p-6">
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="font-mono text-muted-foreground mb-4">
                            {"{"}
                        </motion.div>
                        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-3 pl-4">
                            {properties.map(([key, prop], index) => (
                                <motion.div key={key} variants={itemVariants} whileHover={{ x: 8 }} className="group">
                                    <div className="flex items-start gap-3 p-3 rounded-xl hover:bg-muted/50 transition-colors duration-200">
                                        <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-transparent flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-200">
                                            {iconMap[prop.icon]}
                                        </div>

                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-2 mb-1">
                                                <span className="font-mono text-sm text-primary font-semibold">"{key}"</span>
                                                <span className="text-muted-foreground">:</span>
                                                <span className="px-2 py-0.5 rounded-md bg-secondary text-secondary-foreground text-xs font-mono">
                                                    {prop.type}
                                                </span>

                                                {prop.format && (
                                                    <span className="px-2 py-0.5 rounded-md bg-primary/10 text-primary text-xs font-mono">
                                                        {prop.format}
                                                    </span>
                                                )}
                                            </div>

                                            <p className="text-foreground font-medium truncate">"{prop.value}"</p>
                                        </div>

                                        {index < properties.length - 1 && (
                                            <span className="text-muted-foreground font-mono self-end">,</span>
                                        )}
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>

                        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }} className="mt-6 pl-4">
                            <div className="p-3 rounded-xl">
                                <span className="font-mono text-sm text-primary font-semibold">"skills"</span>
                                <span className="text-muted-foreground">: [</span>

                                <motion.div variants={containerVariants} initial="hidden" animate="visible" className="flex flex-wrap gap-2 mt-3 mb-2">
                                    {personalSchema.skills.map((skill) => (
                                        <motion.span
                                            key={skill}
                                            variants={tagVariants}
                                            whileHover={{ scale: 1.05, y: -2 }}
                                            className="px-3 py-1.5 rounded-full bg-primary text-primary-foreground text-sm font-medium cursor-default shadow-lg shadow-primary/25"
                                        >
                                            {skill} ,
                                        </motion.span>
                                    ))}
                                </motion.div>

                                <span className="text-muted-foreground">],</span>
                            </div>
                        </motion.div>

                        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2 }} className="mt-4 pl-4">
                            <div className="p-3 rounded-xl">
                                <span className="font-mono text-sm text-primary font-semibold">"languages"</span>
                                <span className="text-muted-foreground"> : [</span>

                                <motion.div variants={containerVariants} initial="hidden" animate="visible" className="flex flex-wrap gap-2 mt-3 mb-2">
                                    {personalSchema.languages.map((lang) => (
                                        <motion.span
                                            key={lang}
                                            variants={tagVariants}
                                            whileHover={{ scale: 1.05, y: -2 }}
                                            className="px-3 py-1.5 rounded-full bg-primary text-primary-foreground text-sm font-medium cursor-default shadow-lg shadow-primary/25"
                                        >
                                            {lang} ,
                                        </motion.span>
                                    ))}
                                </motion.div>

                                <span className="text-muted-foreground">]</span>
                            </div>
                        </motion.div>

                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 }} className="font-mono text-muted-foreground mt-4">
                            {"}"}
                        </motion.div>
                    </div>
                </div>
            </motion.div>
        </div>
    )
}
