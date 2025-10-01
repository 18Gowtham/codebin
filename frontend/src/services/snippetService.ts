import api from "./api";

export const getSnippets = async() =>{
    try{
        const response = await api.get('/snippets');
        return response.data;
    }catch(error){
        console.error("Failed to fetch snippets:", error);
        throw error;
    }
};

export const createSnippet = async(snippetData: {
    title: string;
    language: string;
    code_content: string;
}) => {
    try{
        const response = await api.post('/snippets', snippetData);
        return response.data;
    }catch(error){
        console.error('Failed to create snippet:', error);
        throw error;
    }
};

export const deleteSnippet = async (id:number) => {
    try{
        const response = await api.delete(`/snippets/${id}`);
        return response.data;
    }catch(error){
        console.error('Failed to delete snippet:',error);
        throw error;
    }
}

export const updateSnippet = async (
  id: number,
  snippetData: { title: string; language: string; code_content: string }
) => {
  try {
    const response = await api.put(`/snippets/${id}`, snippetData);
    return response.data;
  } catch (error) {
    console.error(`Failed to update snippet with id ${id}:`, error);
    throw error;
  }
};