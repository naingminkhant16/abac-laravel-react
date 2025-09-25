import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Layout from '@/layouts/Layout';
import { Head, useForm } from '@inertiajs/react';
import React, { JSX } from 'react';
const Login = () => {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    function submitLogin(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        post('login');
    }

    return (
        <>
            <Head title="Login" />
            <section className={'flex min-h-screen w-full items-center justify-center'}>
                <div>
                    <Card className="mx-auto w-2xl max-w-md">
                        <CardHeader>
                            <CardTitle className={'text-center text-xl'}>Login to your account</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <form id={'loginForm'} onSubmit={submitLogin}>
                                <div className="flex flex-col gap-6">
                                    <div className="grid gap-2">
                                        <Label htmlFor="email">Email</Label>
                                        <Input
                                            id="email"
                                            type="email"
                                            placeholder="Enter your email"
                                            required
                                            value={data.email}
                                            onChange={(e) => setData('email', e.target.value)}
                                        />
                                        {errors.email && <small className={'text-red-300'}>*{errors.email}</small>}
                                    </div>
                                    <div className="grid gap-2">
                                        <div className="flex items-center">
                                            <Label htmlFor="password">Password</Label>
                                        </div>
                                        <Input
                                            id="password"
                                            type="password"
                                            required
                                            placeholder="Enter your password"
                                            value={data.password}
                                            onChange={(e) => {
                                                setData('password', e.target.value);
                                            }}
                                        />
                                        {errors.password && <small className={'text-red-300'}>*{errors.password}</small>}
                                    </div>
                                </div>
                            </form>
                        </CardContent>
                        <CardFooter className="flex-col gap-2">
                            <Button type="submit" className="w-full cursor-pointer" form="loginForm" disabled={processing}>
                                Login
                            </Button>
                        </CardFooter>
                    </Card>
                </div>
            </section>
        </>
    );
};
Login.layout = (page: JSX.Element) => <Layout children={page} />;
export default Login;
