export type Book = {
    id: string
    title: string
    author: string
    genre: string
    tags: string[]
    year_read: number
    rating: number
    impact_score: number  // 1–5, how much it changed you
    notes: string         // your raw thoughts
  }
  
  export const IMPACT_LABELS: Record<number, {
    label: string
    emoji: string
    description: string
    color: string
  }> = {
    1: {
      label: "Negligible",
      emoji: "💤",
      description: "Barely left a trace",
      color: "#6b7280",   // gray
    },
    2: {
      label: "Informative",
      emoji: "📖",
      description: "Learned something new",
      color: "#3b82f6",   // blue
    },
    3: {
      label: "Notable",
      emoji: "💡",
      description: "Shifted my perspective",
      color: "#22c55e",   // green
    },
    4: {
      label: "Transformative",
      emoji: "🔥",
      description: "Changed how I live",
      color: "#f97316",   // orange
    },
    5: {
      label: "Life-Defining",
      emoji: "🌟",
      description: "I am a different person",
      color: "#a855f7",   // purple/gold
    },
  }

  export const mockBooks: Book[] = [
    {
      id: "1",
      title: "Atomic Habits",
      author: "James Clear",
      genre: "Self Help",
      tags: ["habits", "productivity", "psychology"],
      year_read: 2021,
      rating: 5,
      impact_score: 5,
      notes: "Changed my entire approach to building habits",
    },
    {
      id: "2",
      title: "Sapiens",
      author: "Yuval Noah Harari",
      genre: "History",
      tags: ["history", "humanity", "evolution"],
      year_read: 2020,
      rating: 5,
      impact_score: 3,
      notes: "Fascinating but didn't change how I live",
    },
    {
      id: "3",
      title: "The Psychology of Money",
      author: "Morgan Housel",
      genre: "Finance",
      tags: ["money", "psychology", "investing"],
      year_read: 2022,
      rating: 4,
      impact_score: 4,
      notes: "Changed how I think about long term wealth",
    },
    {
      id: "4",
      title: "Deep Work",
      author: "Cal Newport",
      genre: "Self Help",
      tags: ["productivity", "focus", "work"],
      year_read: 2021,
      rating: 4,
      impact_score: 4,
      notes: "Restructured how I approach focused sessions",
    },
    {
      id: "5",
      title: "Thinking Fast and Slow",
      author: "Daniel Kahneman",
      genre: "Psychology",
      tags: ["psychology", "decision making", "bias"],
      year_read: 2019,
      rating: 5,
      impact_score: 3,
      notes: "Eye opening on cognitive bias",
    },
    {
      id: "6",
      title: "The Lean Startup",
      author: "Eric Ries",
      genre: "Business",
      tags: ["startup", "entrepreneurship", "business"],
      year_read: 2023,
      rating: 4,
      impact_score: 2,
      notes: "Good frameworks but too corporate for my taste",
    },
    {
      id: "7",
      title: "Meditations",
      author: "Marcus Aurelius",
      genre: "Philosophy",
      tags: ["stoicism", "philosophy", "mindset"],
      year_read: 2022,
      rating: 5,
      impact_score: 5,
      notes: "Returns to this every year. Core to how I think.",
    },
    {
      id: "8",
      title: "The Almanack of Naval Ravikant",
      author: "Eric Jorgenson",
      genre: "Philosophy",
      tags: ["philosophy", "wealth", "happiness"],
      year_read: 2023,
      rating: 5,
      impact_score: 4,
      notes: "Reframed how I think about leverage and time",
    },
  ]


  // Build graph links — connect books that share the same genre
  export const buildGraphData = () => {
    const nodes = mockBooks.map((book) => ({
      id: book.id,
      name: book.title,
      author: book.author,
      genre: book.genre,
      year: book.year_read,
      rating: book.rating,
      impact_score: book.impact_score,  // ← this line is new
      val: book.impact_score,
    }))
  
    const links: { source: string; target: string }[] = []
  
    for (let i = 0; i < mockBooks.length; i++) {
      for (let j = i + 1; j < mockBooks.length; j++) {
        if (mockBooks[i].genre === mockBooks[j].genre) {
          links.push({
            source: mockBooks[i].id,
            target: mockBooks[j].id,
          })
        }
      }
    }
  
    return { nodes, links }
  }