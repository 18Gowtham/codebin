// src/components/SnippetCard.tsx
import { Box, Heading, Badge, VStack, HStack, Button, Spacer, useToast, IconButton } from '@chakra-ui/react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { Snippet } from '../types';
import { CopyIcon, CheckIcon } from '@chakra-ui/icons';
import { useState } from 'react';
// Define the shape of the snippet prop


interface SnippetCardProps {
  snippet: Snippet;
  onDelete: (id:number) => void;
  onEdit: (snippet:Snippet) =>void;
}

const SnippetCard = ({ snippet, onDelete, onEdit }: SnippetCardProps) => {
  const [isCopied, setIsCopied] = useState(false);
  const toast = useToast();
  const handleCopy = () =>{
    navigator.clipboard.writeText(snippet.code_content).then(()=>{
      setIsCopied(true);
      toast({
        title:'Copied to Clipboard!',
        status: 'success',
        duration:2000,
        isClosable:true,
      });
      setTimeout(()=> setIsCopied(false), 2000);
    })
  }
  return (
    <Box
      p={5}
      borderWidth="1px"
      borderRadius="lg"
      borderColor="brand.primary"
      width="100%"
      maxWidth="800px"
      bg="gray.800"
    >
      <VStack align="stretch" spacing={4}>
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Heading size="md">{snippet.title}</Heading>
          <Badge
            colorScheme="pink"
            variant="solid"
            textTransform="lowercase"
            fontSize="sm"
          >
            {snippet.language}
          </Badge>
        </Box>

        <Box position='relative' borderRadius="md" overflow="hidden" fontSize="sm">
          <IconButton
            aria-label='Copy code'
            icon={isCopied?<CheckIcon/>: <CopyIcon/>}
            onClick={handleCopy}
            size='sm'
            position='absolute'
            top='0.5rem'
            right='05.rem'
            colorScheme={isCopied?'green': 'gray'}
            zIndex='1'
          />
          <SyntaxHighlighter
            language={snippet.language.toLowerCase()}
            style={vscDarkPlus}
            showLineNumbers
            wrapLines
            wrapLongLines
          >
            {String(snippet.code_content)}
          </SyntaxHighlighter>
        </Box>
        <HStack>
          <Spacer/>
          <Button variant="outline" size="sm" onClick={()=>onEdit(snippet)} colorScheme='blue'>Edit</Button>
          <Button colorScheme='red' size='sm' onClick={()=>onDelete(snippet.id)}>
            Delete
          </Button>
        </HStack>
      </VStack>
    </Box>
  );
};

export default SnippetCard;