import type { ReactNode } from "react";
import logo from "@/assets/logos/momentum-logo.png";

type Props = {
    title: string;
    subtitle: string;
    children: ReactNode;
};

export default function AuthLayout({
                                       title,
                                       subtitle,
                                       children,
                                   }: Props) {
    return (
        <div className="min-h-screen bg-[#050816] text-white overflow-hidden">

            <div className="grid min-h-screen lg:grid-cols-[1.2fr_0.8fr]">

                {/* LEFT */}

                    <div className="relative hidden lg:flex flex-col justify-center pl-36 pr-20">

                    {/* background glow */}

                    <div className="absolute left-0 top-1/2 h-[550px] w-[550px] -translate-y-1/2 rounded-full bg-indigo-600/10 blur-[160px]" />

                    <div className="relative z-10 left-10">

                        <img
                            src={logo}
                            alt="Momentum"
                            className="justify-center align-center h-30 w-30 rounded-xl"
                        />

                        <h1 className="text-7xl font-semibold tracking-[-0.06em] leading-none text-white">
                            Momentum
                        </h1>

                        <p className="mt-8 max-w-lg text-xl leading-relaxed text-slate-300">
                            Build habits.
                            <br />
                            Stay consistent.
                            <br />
                            Become unstoppable.
                        </p>

                        <div className="mt-20 w-full max-w-[520px] rounded-3xl bg-slate-900/70 p-8 shadow-xl backdrop-blur-sm">
                            <p className="text-sm italic leading-relaxed text-slate-300">
                                "Small habits.
                                <br />
                                Massive change."
                            </p>
                        </div>

                    </div>

                </div>

                {/* RIGHT */}

                <div className="flex items-center justify-center px-8">

                    <div className="w-full max-w-[470px] rounded-[32px] bg-[#0F172A]/90 p-14 shadow-2xl backdrop-blur-xl">

                        <h2 className="text-4xl font-bold">
                            {title}
                        </h2>

                        <p className="mt-3 text-slate-400">
                            {subtitle}
                        </p>

                        <div className="mt-10">
                            {children}
                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}