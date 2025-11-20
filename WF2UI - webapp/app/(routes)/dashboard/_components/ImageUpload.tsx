"use client"
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { CloudUpload, Loader2Icon, WandSparkles, X } from 'lucide-react'
import Image from 'next/image'
//@ts-ignore
import uuid4 from "uuid4";
import React, { ChangeEvent, useState } from 'react'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { getDownloadURL, ref, uploadBytes } from 'firebase/storage'
import { storage } from '@/configs/firebaseConfig'
import axios from 'axios'
import { uuid } from 'drizzle-orm/pg-core'
import { useAuthContext } from '@/app/provider'
import { useRouter } from 'next/navigation'
import Constants from '@/data/Constants'
import { toast } from 'sonner'
function ImageUpload() {

    const [previewUrl, setPreviewUrl] = useState<string | null>(null)
    const [file, setFile] = useState<any>();
    const [model, setModel] = useState<string>();
    const [description, setDescription] = useState<string>();
    const { user } = useAuthContext();
    const router = useRouter();
    const [loading, setLoading] = useState(false);

    const OnImageSelect = (event: ChangeEvent<HTMLInputElement>) => {
        const files = event.target.files;
        if (files) {
            console.log(files[0])
            const imageUrl = URL.createObjectURL(files[0]);
            setFile(files[0]);
            setPreviewUrl(imageUrl);
        }
    }
    
    const OnConverToCodeButtonClick = async () => {
        if (!file || !model || !description) {
          console.log("Please select all fields");
          return;
        }
      
        setLoading(true);
        const uid = uuid4();
      
        const formData = new FormData();
        formData.append("file", file); // File object
        formData.append("uid", uid);
        formData.append("description", description);
        formData.append("model", model);
        formData.append("email", user?.email || "");
      
        const res = await fetch("/api/wireframe-to-code", {
          method: "POST",
          body: formData,
        });
        console.log(res)
        const data = await res.json();
        console.log(data)
        if (data?.error) {
          toast("Not enough credits");
          setLoading(false);
          return;
        }
      
        router.push("/view-code/" + uid);
        setLoading(false);
      };
      
    

    return (
        <div className="mt-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {!previewUrl ? (
            <div className="flex flex-col items-center justify-center p-8 border-2 border-dashed border-gray-300 rounded-xl shadow-sm bg-white dark:bg-neutral-800">
              <CloudUpload className="h-10 w-10 text-purple-600 mb-3" />
              <h2 className="text-xl font-semibold text-gray-800 dark:text-white">Upload Image</h2>
              <p className="text-sm text-gray-500 mt-1">Select a wireframe image to begin</p>
      
              <div className="mt-5 w-full flex justify-center">
                <label htmlFor="imageSelect" className="cursor-pointer">
                  <span className="inline-block bg-purple-600 text-white px-6 py-2 rounded-md font-medium hover:bg-purple-700 transition">
                    Select Image
                  </span>
                </label>
                <input
                  type="file"
                  id="imageSelect"
                  className="hidden"
                  multiple={false}
                  onChange={OnImageSelect}
                />
              </div>
            </div>
          ) : (
            <div className="relative p-6 border-2 border-dashed rounded-xl bg-white dark:bg-neutral-800">
              <Image
                src={previewUrl}
                alt="preview"
                width={500}
                height={250}
                className="w-full h-[250px] object-contain rounded-md"
              />
              <button
                onClick={() => setPreviewUrl(null)}
                className="absolute top-3 right-3 text-red-500 hover:text-red-600"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
          )}
      
          <div className="p-8 border rounded-xl shadow-sm bg-white dark:bg-neutral-800">
            <h2 className="text-xl font-semibold text-gray-800 dark:text-white">Select AI Model</h2>
      
            <Select onValueChange={(value) => setModel(value)}>
              <SelectTrigger className="w-full mt-4">
                <SelectValue placeholder="Select AI Model" />
              </SelectTrigger>
              <SelectContent>
                {Constants?.AiModelList.map((model, index) => (
                  <SelectItem value={model.name} key={index}>
                    <div className="flex items-center gap-2">
                      <Image src={model.icon} alt={model.name} width={25} height={25} />
                      <span>{model.name}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
      
            <h2 className="text-xl font-semibold mt-8 text-gray-800 dark:text-white">
              Description
            </h2>
            <Textarea
              onChange={(event) => setDescription(event?.target.value)}
              className="mt-3 h-36"
              placeholder="Describe your web page"
            />
          </div>
        </div>
      
        <div className="mt-12 flex justify-center">
          <Button
            onClick={OnConverToCodeButtonClick}
            disabled={loading}
            className="flex items-center bg-purple-600 hover:bg-purple-700 gap-2 px-6 py-3"
          >
            {loading ? <Loader2Icon className="animate-spin" /> : <WandSparkles />} 
            Convert to Code
          </Button>
        </div>
      </div>
    )
}

export default ImageUpload