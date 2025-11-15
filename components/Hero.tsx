import { MoveRight, PhoneCall } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export const Hero3 = () => (
  <div className="w-full py-20 lg:py-40 bg-transparent mt-12 px-6 lg:px-0">
    <div className="container mx-auto">
      <div className="grid grid-cols-1 gap-8 items-center lg:grid-cols-2">
        <div className="flex gap-4 flex-col">
          <div>
            <Badge variant="outline">We&apos;re live!</Badge>
          </div>
          <div className="flex gap-4 flex-col">
            <h1 className="text-5xl md:text-7xl max-w-lg tracking-tighter text-left font-regular text-white">
              This is the start of something!
            </h1>
            <p className="text-xl leading-relaxed tracking-tight max-w-md text-left text-white">
              Managing a small business today is already tough. Avoid further
              complications by ditching outdated, tedious trade methods. Our
              goal is to streamline SMB trade, making it easier and faster than
              ever.
            </p>
          </div>
          <div className="flex flex-row gap-4">
            <Button size="lg" className="gap-4 border-white text-white bg-transparent hover:bg-white/10" variant="outline">
              Jump on a call <PhoneCall className="w-4 h-4" />
            </Button>
            <Button size="lg" className="gap-4 border-white text-white bg-transparent hover:bg-white/10">
              Sign up here <MoveRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
        {/* Make this div transparent so DarkVeil shows */}
        <div className="bg-transparent rounded-md aspect-square w-68 mx-auto sm:w-64 md:w-80 lg:w-96 xl:w-[28rem] rounded-lg border border-white/20 bg-transparent overflow-hidden border border-white/20">
          <div className="w-full lg:w-auto lg:ml-auto rounded-lg border border-white/20 overflow-hidden aspect-square">
            <img
              src="https://gifdb.com/images/high/cartoon-cat-sketch-drawing-computer-q6ahnmbmjt8tuj6a.gif"
              alt="catdev"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
);
