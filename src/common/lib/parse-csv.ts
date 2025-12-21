// Utility to parse CSV data
export type ProjectFromCSV = {
  id_proj: string;
  nome_proj: string;
  tipo_proj: string;
  completo_proj: boolean;
  link_proj: string;
  imagem_proj_url: string;
  date: string;
  descricao_proj: string;
};

export function parseCSV(csvText: string): ProjectFromCSV[] {
  const lines = csvText.trim().split('\n');
  const headers = lines[0].split(',');
  
  const projects: ProjectFromCSV[] = [];
  
  for (let i = 1; i < lines.length; i++) {
    const line = lines[i];
    if (!line.trim()) continue;
    
    // Handle CSV parsing with proper quote handling
    const values: string[] = [];
    let currentValue = '';
    let insideQuotes = false;
    
    for (let j = 0; j < line.length; j++) {
      const char = line[j];
      
      if (char === '"') {
        insideQuotes = !insideQuotes;
      } else if (char === ',' && !insideQuotes) {
        values.push(currentValue);
        currentValue = '';
      } else {
        currentValue += char;
      }
    }
    values.push(currentValue); // Push the last value
    
    if (values.length >= 8) {
      projects.push({
        id_proj: values[0],
        nome_proj: values[1],
        tipo_proj: values[2],
        completo_proj: values[3]?.toLowerCase() === 'true',
        link_proj: values[4],
        imagem_proj_url: values[5],
        date: values[6] || '2023',
        descricao_proj: values[7],
      });
    }
  }
  
  return projects;
}

