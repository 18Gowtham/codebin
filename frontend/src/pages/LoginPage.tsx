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

const LoginPage = () =>{
    const {login} = useAuth();
    const navigate = useNavigate();
    const toast = useToast();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = async (event: React.FormEvent) =>{
        event.preventDefault();
        try{
            await login({email, password});
            navigate('/');//redirect to dashboard on success
        }catch(error:any){
            toast({
                title:'Login failed.',
                description: error.response?.data?.message || 'Invalid credentials.',
                status: 'error',
                duration:5000,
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
                    <Heading>Login</Heading>
                    <FormControl isRequired>
                        <FormLabel>Email</FormLabel>
                        <Input
                            type="email"
                            value={email}
                            onChange={(e)=> setEmail(e.target.value)}
                            placeholder="Enter your email"
                            focusBorderColor="brand.secondary"
                        />
                    </FormControl>
                    <FormControl isRequired>
                        <FormLabel>Password</FormLabel>
                        <Input
                            type="password"
                            value={password}
                            onChange={(e)=> setPassword(e.target.value)}
                            placeholder="Enter your password"
                            focusBorderColor="brand.secondary"
                        />
                    </FormControl>
                    <Button type ="submit" colorScheme="blue" width="full">
                        Login
                    </Button>
                    <Text>
                        Don't have an account?{' '}
                        <ChakraLink as={ReactRouterLink} to="/register" color="blue.500">
                            Register here
                        </ChakraLink>

                    </Text>
                </VStack>


            </Box>

        </Box>
    )
}

export default LoginPage;