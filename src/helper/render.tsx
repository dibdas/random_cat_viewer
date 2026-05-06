  const renderStat = (label: string, value: number | undefined) => {
    if (value === undefined) return null;
    return (
      <div className="flex items-center justify-between text-xs py-1">
        <span className="text-gray-500 capitalize">{label.replace('_', ' ')}</span>
        <div className="flex gap-1">
          {[...Array(5)].map((_, i) => (
            <div 
              key={i} 
              className={`h-1.5 w-6 rounded-full ${i < value ? 'bg-blue-400' : 'bg-gray-200'}`} 
            />
          ))}
        </div>
      </div>
      
    );
  };
  export default renderStat;