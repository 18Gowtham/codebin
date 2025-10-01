import { useState } from "react";
import { 
    Box,
    Button,
    FormControl,
    FormLabel,
    Input,
    VStack,
    Heading,
    Text,
    Link as ChakraLink,
    useToast,
} from '@chakra-ui/react';


import {Link as ReactRouterLink, useNavigate} from 'react-router-dom';
import { useAuth } from "../context/AuthContext";

const RegistrationPage = () =>{
    const {register} = useAuth();
    const navigate = useNavigate();
    const toast = useToast();

    const [username,setUsername]= useState('');
    const [email,setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = async (event: React.FormEvent)=>{
        event.preventDefault();
        try{
            await register({username, email, password});
            toast({
                title:'Registration sucessful!',
                description:'Please login to continue.',
                status:'success',
                duration: 5000,
                isClosable: true,
            });
            navigate('/login');
        }catch(error:any){
            toast({
                title:'Registration failed.',
                description: error.response?.data?.message || 'Something went wrong.',
                status: 'error',
                duration: 5000,
                isClosable: true,
            });
        }
        
    };

    return(
        <Box
      display="flex"
      alignItems="center"
      justifyContent="center"
      minH="100vh"
      
    >
      <Box
        p={8}
        maxWidth="400px"
        borderWidth={1}
        borderRadius={8}
        borderColor="brand.primary"
        boxShadow="0 0 20px rgba(0,245,212,0.3)"
        
      >
        <VStack as="form" spacing={4} onSubmit={handleSubmit}>
          <Heading>Register</Heading>
          <FormControl isRequired>
            <FormLabel>Username</FormLabel>
            <Input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Choose a username"
              focusBorderColor="brand.secondary"
            />
          </FormControl>
          <FormControl isRequired>
            <FormLabel>Email</FormLabel>
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              focusBorderColor="brand.secondary"
            />
          </FormControl>
          <FormControl isRequired>
            <FormLabel>Password</FormLabel>
            <Input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Create a password"
              focusBorderColor="brand.secondary"
            />
          </FormControl>
          <Button type="submit" colorScheme="blue" width="full">
            Register
          </Button>
          <Text>
            Already have an account?{' '}
            <ChakraLink as={ReactRouterLink} to="/login" color="blue.500">
              Login here
            </ChakraLink>
          </Text>
        </VStack>
      </Box>
    </Box>
    );

}

export default RegistrationPage;