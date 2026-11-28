export const codeExamples = {
  'App.tsx': `
    import React from 'react';
    import { useQuery } from 'react-query';
    import { getTodos } from '../api/todos';
    
    const Todos = () => {
      const { data, isLoading, isError } = useQuery('todos', getTodos);
    
      if (isLoading) return <div>Loading...</div>;
      if (isError) return <div>Error :(</div>;
    
      return (
        <ul>
          {data.map((todo) => (
            <li key={todo.id}>{todo.title}</li>
          ))}
        </ul>
      );
    };
    
    export default Todos;
    `,
    'Hero.tsx': `
    import React from 'react';
    import { useQuery } from 'react-query';
    import { getHero } from '../api/hero';

    const Hero = () => {

      const { data, isLoading, isError } = useQuery('hero', getHero);

      if (isLoading) return <div>Loading...</div>;
      if (isError) return <div>Error :
    }
    `,
    'Navbar.tsx': `
    import React from 'react';
    import { useQuery } from 'react-query';
    import { getHero } from '../api/hero';

    const Navbar = () => {
      const { data, isLoading, isError } = useQuery('hero', getHero);

      if (isLoading) return <div>Loading...</div>;
      if (isError) return <div>Error :
    }
    `
}

export const floatingCards = {
  "App.tsx": {
    bgColor: "bg-blue-500/20",
    iconColor: "text-blue-400",
    textColor: "text-blue-200",
    contentColor: "text-blue-300",
    icon: "AI",
    title: "Smart Completion",
    content: 'AI-powered code completion with a focus on TypeScript and React'
  },
  "Hero.tsx": {
    bgColor: "bg-green-500/20",
    iconColor: "text-green-400",
    textColor: "text-green-200",
    contentColor: "text-green-300",
    icon: "👋",
    title: "Welcome",
  },
  "Navbar.tsx": {
    bgColor: "bg-red-500/20",
    iconColor: "text-red-400",
    textColor: "text-red-200",
    contentColor: "text-red-300",
    icon: "📚",
    title: "Documentation",
    content: 'Check out the docs to learn more about how to use this template'
  }
}