'use client'

import { useState } from 'react'
import { Editor } from '@/features/editor'
import type { EditorContent, EditorStats } from '@/features/editor'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

/**
 * Test page for the TipTap rich text editor.
 * Allows testing all editor features including formatting, blocks, and content export.
 */
export default function EditorTestPage() {
    const [jsonContent, setJsonContent] = useState<EditorContent | null>(null)
    const [stats, setStats] = useState<EditorStats>({ characters: 0, words: 0 })

    const handleJSONChange = (json: EditorContent) => {
        setJsonContent(json)
    }

    const handleStatsChange = (newStats: EditorStats) => {
        setStats(newStats)
    }

    const handleExportJSON = () => {
        if (jsonContent) {
            const blob = new Blob([JSON.stringify(jsonContent, null, 2)], {
                type: 'application/json',
            })
            const url = URL.createObjectURL(blob)
            const a = document.createElement('a')
            a.href = url
            a.download = 'editor-content.json'
            a.click()
            URL.revokeObjectURL(url)
        }
    }

    return (
        <div className="container mx-auto py-8 max-w-4xl">
            <div className="mb-8">
                <h1 className="text-3xl font-bold">Rich Text Editor Test</h1>
                <p className="text-muted-foreground mt-2">
                    Test the TipTap editor with all formatting options, blocks, and features.
                </p>
            </div>

            {/* Stats Bar */}
            <div className="flex items-center gap-4 mb-4 text-sm text-muted-foreground">
                <span>{stats.characters} characters</span>
                <span>•</span>
                <span>{stats.words} words</span>
            </div>

            {/* Editor */}
            <Editor
                placeholder="Start writing or press '/' for commands..."
                onJSONChange={handleJSONChange}
                onStatsChange={handleStatsChange}
                className="min-h-[400px]"
            />

            {/* Export Actions */}
            <div className="flex gap-2 mt-4">
                <Button onClick={handleExportJSON} variant="outline">
                    Export JSON
                </Button>
            </div>

            {/* JSON Preview */}
            <Card className="mt-8">
                <CardHeader>
                    <CardTitle>JSON Content Preview</CardTitle>
                    <CardDescription>
                        This is the TipTap JSON format that gets stored in the database.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <pre className="bg-muted p-4 rounded-lg overflow-auto max-h-[300px] text-xs">
                        {jsonContent ? JSON.stringify(jsonContent, null, 2) : 'No content yet'}
                    </pre>
                </CardContent>
            </Card>

            {/* Features List */}
            <Card className="mt-8">
                <CardHeader>
                    <CardTitle>Available Features</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
                        <div>
                            <h4 className="font-semibold mb-2">Text Formatting</h4>
                            <ul className="text-muted-foreground space-y-1">
                                <li>• Bold, Italic, Underline</li>
                                <li>• Strikethrough</li>
                                <li>• Inline Code</li>
                                <li>• Links</li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-semibold mb-2">Headings</h4>
                            <ul className="text-muted-foreground space-y-1">
                                <li>• Heading 1</li>
                                <li>• Heading 2</li>
                                <li>• Heading 3</li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-semibold mb-2">Lists</h4>
                            <ul className="text-muted-foreground space-y-1">
                                <li>• Bullet List</li>
                                <li>• Ordered List</li>
                                <li>• Task List</li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-semibold mb-2">Blocks</h4>
                            <ul className="text-muted-foreground space-y-1">
                                <li>• Code Block (with syntax highlighting)</li>
                                <li>• Blockquote</li>
                                <li>• Horizontal Rule</li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-semibold mb-2">Media</h4>
                            <ul className="text-muted-foreground space-y-1">
                                <li>• Images (URL)</li>
                                <li>• YouTube Embeds</li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-semibold mb-2">Tables</h4>
                            <ul className="text-muted-foreground space-y-1">
                                <li>• Insert Tables</li>
                                <li>• Add/Remove Rows</li>
                                <li>• Add/Remove Columns</li>
                            </ul>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
