import { Form, Head } from '@inertiajs/react';

import { PrimaryButton } from '@/components/admin/fields';
import { display } from '@/layouts/admin-layout';

const control =
    'w-full rounded-md border border-[#18262B]/25 bg-white/70 px-3 py-2.5 outline-none focus:border-[#2647D9] focus:bg-white focus:ring-2 focus:ring-[#2647D9]/20 aria-invalid:border-red-600';

export default function Login() {
    return (
        <div className="grid min-h-screen place-items-center bg-[#E4E8E6] px-6 font-['Atkinson_Hyperlegible',sans-serif] text-[#18262B] antialiased">
            <Head title="Sign in" />
            <div className="w-full max-w-sm">
                <h1 className={`${display} text-3xl font-bold tracking-tight`}>Sign in to edit your portfolio</h1>
                <Form action="/login" method="post" resetOnError={['password']} className="mt-8 space-y-5">
                    {({ errors, processing }) => (
                        <>
                            <div>
                                <label htmlFor="email" className="mb-1.5 block text-sm font-bold">
                                    Email
                                </label>
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    autoComplete="username"
                                    required
                                    autoFocus
                                    aria-invalid={errors.email ? true : undefined}
                                    className={control}
                                />
                                {errors.email && <p className="mt-1.5 text-sm text-red-700">{errors.email}</p>}
                            </div>
                            <div>
                                <label htmlFor="password" className="mb-1.5 block text-sm font-bold">
                                    Password
                                </label>
                                <input
                                    id="password"
                                    name="password"
                                    type="password"
                                    autoComplete="current-password"
                                    required
                                    aria-invalid={errors.password ? true : undefined}
                                    className={control}
                                />
                                {errors.password && <p className="mt-1.5 text-sm text-red-700">{errors.password}</p>}
                            </div>
                            <label className="flex items-center gap-2 text-sm">
                                <input type="checkbox" name="remember" value="1" className="size-4 accent-[#2647D9]" />
                                Keep me signed in
                            </label>
                            <PrimaryButton type="submit" disabled={processing}>
                                {processing ? 'Signing in…' : 'Sign in'}
                            </PrimaryButton>
                        </>
                    )}
                </Form>
                <a href="/" className="mt-10 inline-block text-sm text-[#18262B]/60 hover:text-[#2647D9]">
                    Back to the site
                </a>
            </div>
        </div>
    );
}
