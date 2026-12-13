import Welcome from "./welcome";

export default function Loading() {


    

    return (
        <div className="flex min-h-screen items-center justify-center overflow-hidden relative">
            <div className="perspective-3d">
                <div className="card-3d animate-zoom-in">
                    <Welcome />
                </div>
            </div>
        </div>

        // <div className="relative w-full h-screen bg-background overflow-hidden transform-gpu">
        //     <div className="absolute inset-0 opacity-30 -skew-x-12 -translate-x-32 pointer-events-none">
        //         {verticalLines}
        //     </div>

        //     <div className="absolute inset-0 opacity-30 scale-x-150 -skew-x-12 pointer-events-none">
        //         {horizontalLines}
        //     </div>

        //     <div className="relative flex items-center justify-center h-full">
        //         <div className="bg-background border-2 border-border border-dashed flex flex-col items-center justify-center -skew-x-12 p-4 md:p-8 gap-6 relative overflow-hidden">
        //             <CircleDashed className="size-16 absolute -left-6 -top-7 text-primary/30" />
        //             <svg
        //                 viewBox="0 0 24 24"
        //                 fill="none"
        //                 xmlns="http://www.w3.org/2000/svg"
        //                 className="absolute right-0 top-0 translate-x-[48%] -translate-y-[23.5px] z-50 size-12 stroke-ring"
        //             >
        //                 <line
        //                     x1="12"
        //                     y1="5"
        //                     x2="12"
        //                     y2="19"
        //                     strokeWidth="0.5"
        //                 />
        //                 <line
        //                     x1="5"
        //                     y1="12"
        //                     x2="19"
        //                     y2="12"
        //                     strokeWidth="0.5"
        //                 />
        //             </svg>
        //             <svg
        //                 viewBox="0 0 24 24"
        //                 fill="none"
        //                 xmlns="http://www.w3.org/2000/svg"
        //                 className="absolute right-0 bottom-0 translate-x-[48%] translate-y-[23.5px] z-50 size-12 stroke-ring"
        //             >
        //                 <line
        //                     x1="12"
        //                     y1="5"
        //                     x2="12"
        //                     y2="19"
        //                     strokeWidth="0.5"
        //                 />
        //                 <line
        //                     x1="5"
        //                     y1="12"
        //                     x2="19"
        //                     y2="12"
        //                     strokeWidth="0.5"
        //                 />
        //             </svg>
        //             <svg
        //                 viewBox="0 0 24 24"
        //                 fill="none"
        //                 xmlns="http://www.w3.org/2000/svg"
        //                 className="absolute left-0 bottom-0 -translate-x-[50%] translate-y-[23.5px] z-50 size-12 stroke-ring"
        //             >
        //                 <line
        //                     x1="12"
        //                     y1="5"
        //                     x2="12"
        //                     y2="19"
        //                     strokeWidth="0.5"
        //                 />
        //                 <line
        //                     x1="5"
        //                     y1="12"
        //                     x2="19"
        //                     y2="12"
        //                     strokeWidth="0.5"
        //                 />
        //             </svg>
        //             <div className="w-full flex items-center justify-between text-white text-4xl font-semibold tracking-wide">

        //                 <div className="flex items-center p-2">
        //                     <DottedText text='LOADING' dotSize={2.5} dotGap={1} />

        //                     <motion.span
        //                         animate={{ opacity: [0.2, 1, 0.2] }}
        //                         transition={{ duration: 0.5, repeat: Infinity }}
        //                         className="text-primary"
        //                     >
        //                         {" "}...
        //                     </motion.span>
        //                 </div>

        //                 <div className="relative ml-2">
        //                     <motion.span
        //                         animate={{ opacity: [0.6, 1, 0.6] }}
        //                         transition={{ duration: 1, repeat: Infinity }}
        //                         className="text-primary font-bold tracking-tight"
        //                     >
        //                         {progress}%
        //                     </motion.span>

        //                     {glitch && (
        //                         <>
        //                             <span className="absolute inset-0 text-red-500 translate-x-[2px] -translate-y-[1px] opacity-80">
        //                                 {progress}%
        //                             </span>
        //                             <span className="absolute inset-0 text-blue-500 -translate-x-[2px] translate-y-[1px] opacity-80">
        //                                 {progress}%
        //                             </span>
        //                         </>
        //                     )}
        //                 </div>
        //             </div>

        //             {/* GRID ANIMATION */}
        //             <div className="flex flex-col items-center justify-center p-4">
        //                 <div className="grid grid-cols-24 gap-x-1">
        //                     {Array.from({ length: 24 }).map((_, i) => (
        //                         <Upper key={i} index={i} />
        //                     ))}
        //                 </div>

        //                 <div className="grid grid-cols-24 gap-x-1">
        //                     {Array.from({ length: 24 }).map((_, i) => (
        //                         <Lower key={i} index={i} />
        //                     ))}
        //                 </div>
        //             </div>
        //         </div>
        //     </div>
        // </div>
    );
}




