// src/pages/DashboardPage.tsx
import { useEffect, useState, useRef } from 'react';
import {
  Box,
  Heading,
  Button,
  VStack,
  Text,
  Spinner,
  useDisclosure,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalCloseButton,
  ModalBody,
  FormControl,
  FormLabel,
  Input,
  ModalFooter,
  Textarea,
  useToast,
  AlertDialog,
  AlertDialogBody,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogContent,
  AlertDialogOverlay,
} from '@chakra-ui/react';
import { useAuth } from '../context/AuthContext';
import { getSnippets, createSnippet, deleteSnippet, updateSnippet } from '../services/snippetService';
import SnippetCard from '../components/SnippetCard';
import { Snippet } from '../types';

const DashboardPage = () => {
  // HOOKS
  const { logout } = useAuth();
  const toast = useToast();
  const cancelRef = useRef<HTMLButtonElement>(null);
  
  // State for the main snippet list and loading
  const [snippets, setSnippets] = useState<Snippet[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // State and controls for the Create/Edit Modal
  const { isOpen: isModalOpen, onOpen: onModalOpen, onClose: onModalClose } = useDisclosure();
  const [title, setTitle] = useState('');
  const [language, setLanguage] = useState('');
  const [code, setCode] = useState('');
  const [snippetToEdit, setSnippetToEdit] = useState<Snippet | null>(null);

  // State and controls for the Delete Alert Dialog
  const [snippetIdToDelete, setSnippetIdToDelete] = useState<number | null>(null);
  const { isOpen: isAlertOpen, onOpen: onAlertOpen, onClose: onAlertClose } = useDisclosure();

  // DATA FETCHING
  const fetchSnippets = async () => {
    try {
      setIsLoading(true);
      const data = await getSnippets();
      setSnippets(data);
    } catch (error) {
      toast({ title: 'Error fetching snippets.', description: 'Please try again later.', status: 'error', duration: 5000, isClosable: true });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchSnippets();
  }, []);

  // HANDLERS
  const openCreateModal = () => {
    setSnippetToEdit(null);
    setTitle('');
    setLanguage('');
    setCode('');
    onModalOpen();
  };
  
  const openEditModal = (snippet: Snippet) => {
    setSnippetToEdit(snippet);
    setTitle(snippet.title);
    setLanguage(snippet.language);
    setCode(snippet.code_content);
    onModalOpen();
  };

  const handleFormSubmit = async () => {
    if (!title || !language || !code) {
      toast({ title: 'All fields are required.', status: 'warning', duration: 3000, isClosable: true });
      return;
    }

    const snippetData = { title, language, code_content: code };

    try {
      if (snippetToEdit) {
        await updateSnippet(snippetToEdit.id, snippetData);
        toast({ title: 'Snippet updated!', status: 'success', duration: 3000, isClosable: true });
      } else {
        await createSnippet(snippetData);
        toast({ title: 'Snippet created!', status: 'success', duration: 3000, isClosable: true });
      }
      onModalClose();
      fetchSnippets();
    } catch (error) {
      toast({ title: `Error ${snippetToEdit ? 'updating' : 'creating'} snippet.`, status: 'error', duration: 3000, isClosable: true });
    }
  };

  const handleDeleteClick = (id: number) => {
    setSnippetIdToDelete(id);
    onAlertOpen();
  };

  const confirmDelete = async () => {
    if (snippetIdToDelete) {
      try {
        await deleteSnippet(snippetIdToDelete);
        setSnippets(snippets.filter((snippet) => snippet.id !== snippetIdToDelete));
        toast({ title: 'Snippet deleted.', status: 'success', duration: 3000, isClosable: true });
      } catch (error) {
        toast({ title: 'Error deleting snippet.', status: 'error', duration: 3000, isClosable: true });
      } finally {
        onAlertClose();
        setSnippetIdToDelete(null);
      }
    }
  };

  return (
    <Box p={8} width="100%">
      <VStack spacing={8}>
        <Heading>Your CodeBin</Heading>
        
        <Button onClick={openCreateModal}>+ Create New Snippet</Button>

        {isLoading ? (
          <Spinner size="xl" color="brand.primary" />
        ) : snippets.length > 0 ? (
          snippets.map((snippet) => (
            <SnippetCard key={snippet.id} snippet={snippet} onDelete={handleDeleteClick} onEdit={openEditModal} />
          ))
        ) : (
          <Text>You haven't created any snippets yet. Click the button to create one!</Text>
        )}

        <Button onClick={logout} colorScheme="pink" variant="outline">
          Logout
        </Button>
      </VStack>

      {/* Create/Edit Snippet Modal */}
      <Modal isOpen={isModalOpen} onClose={onModalClose}>
        <ModalOverlay />
        <ModalContent bg="gray.800" borderColor="brand.primary" borderWidth={1}>
          <ModalHeader>{snippetToEdit ? 'Edit Snippet' : 'Create a New Snippet'}</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <VStack spacing={4}>
              <FormControl isRequired>
                <FormLabel>Title</FormLabel>
                <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g., JavaScript FizzBuzz" focusBorderColor="brand.secondary" />
              </FormControl>
              <FormControl isRequired>
                <FormLabel>Language</FormLabel>
                <Input value={language} onChange={(e) => setLanguage(e.target.value)} placeholder="e.g., javascript" focusBorderColor="brand.secondary" />
              </FormControl>
              <FormControl isRequired>
                <FormLabel>Code</FormLabel>
                <Textarea value={code} onChange={(e) => setCode(e.target.value)} placeholder="console.log('Hello, World!');" rows={10} fontFamily="Fira Code" focusBorderColor="brand.secondary" />
              </FormControl>
            </VStack>
          </ModalBody>
          <ModalFooter>
            <Button variant="ghost" mr={3} onClick={onModalClose}>
              Cancel
            </Button>
            <Button onClick={handleFormSubmit}>Save</Button>
          </ModalFooter>
        </ModalContent>
      </Modal>

      {/* Confirmation Dialog for Deleting */}
      <AlertDialog
        isOpen={isAlertOpen}
        leastDestructiveRef={cancelRef}
        onClose={onAlertClose}
      >
        <AlertDialogOverlay>
          <AlertDialogContent bg="gray.800" borderColor="red.500" borderWidth={1}>
            <AlertDialogHeader fontSize="lg" fontWeight="bold">
              Delete Snippet
            </AlertDialogHeader>
            <AlertDialogBody>
              Are you sure? You can't undo this action afterwards.
            </AlertDialogBody>
            <AlertDialogFooter>
              <Button ref={cancelRef} onClick={onAlertClose}>
                Cancel
              </Button>
              <Button colorScheme="red" onClick={confirmDelete} ml={3}>
                Delete
              </Button>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialogOverlay>
      </AlertDialog>
    </Box>
  );
};

export default DashboardPage;