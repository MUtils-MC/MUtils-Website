import React, {useState} from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import Layout from "../../components/Layout";

export default function MarkdownTest() {
    const [markdown, setMarkdown] = useState("")

    return <Layout title="Markdown" noindex>
        <textarea className="input" aria-label="Markdown input" value={markdown} onChange={e => setMarkdown(e.target.value)}/>
        <div className="plate prose"><ReactMarkdown remarkPlugins={[remarkGfm]}>{markdown}</ReactMarkdown></div>
    </Layout>
}
