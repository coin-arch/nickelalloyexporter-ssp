"use client";

import Image from 'next/image';

interface ContentBlock {
    type: 'heading' | 'paragraph' | 'table' | 'image';
    text?: string;
    level?: number;
    src?: string;
    alt?: string;
    rows?: Array<Array<{
        tag: string;
        text: string;
        align: string;
        colSpan: number;
        rowSpan: number;
    }>>;
}

export default function DynamicContent({ content }: { content: ContentBlock[] }) {
    return (
        <div className="space-y-8">
            {content.map((block, idx) => {
                switch (block.type) {
                    case 'heading':
                        const HeadingTag = `h${block.level || 2}` as 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
                        return (
                            <HeadingTag
                                key={idx}
                                className="text-2xl font-bold text-slate-900 mt-12 mb-4"
                                style={{ fontSize: block.level === 1 ? '24px' : '20px' }}
                            >
                                {block.text}
                            </HeadingTag>
                        );
                    case 'paragraph':
                        return (
                            <p key={idx} className="text-lg text-slate-600 leading-relaxed text-justify">
                                {block.text}
                            </p>
                        );
                    case 'image':
                        return (
                            <div key={idx} className="my-12 relative rounded-3xl overflow-hidden shadow-2xl border border-slate-200 w-full group">
                                <Image
                                    src={block.src || ''}
                                    alt={block.alt || ''}
                                    width={1200}
                                    height={800}
                                    className="object-contain w-full h-auto transform transition-transform duration-700 group-hover:scale-105"
                                    priority={idx < 2} // Prioritize first few images
                                />
                                {block.alt && (
                                    <div className="absolute bottom-0 inset-x-0 bg-slate-900/60 backdrop-blur-md p-4 text-white text-sm text-center font-bold tracking-wide">
                                        {block.alt}
                                    </div>
                                )}
                            </div>
                        );
                    case 'table':
                        return (
                            <div key={idx} className="my-10 overflow-x-auto rounded-xl border border-slate-200 shadow-sm">
                                <table className="w-full text-left border-collapse">
                                    <tbody>
                                        {block.rows?.map((row, rowIdx) => (
                                            <tr key={rowIdx} className="border-b border-slate-100 last:border-0 hover:bg-slate-50 transition-colors">
                                                {row.map((cell, cellIdx) => {
                                                    const CellTag = cell.tag === 'th' ? 'th' : 'td';
                                                    return (
                                                        <CellTag
                                                            key={cellIdx}
                                                            colSpan={cell.colSpan}
                                                            rowSpan={cell.rowSpan}
                                                            className={`p-4 text-sm ${cell.tag === 'th'
                                                                ? 'bg-slate-900 text-white font-bold uppercase tracking-wider'
                                                                : 'text-slate-700 font-medium'
                                                                }`}
                                                            style={{ textAlign: (cell.align as any) || 'left' }}
                                                        >
                                                            {cell.text}
                                                        </CellTag>
                                                    );
                                                })}
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        );
                    default:
                        return null;
                }
            })}
        </div>
    );
}
