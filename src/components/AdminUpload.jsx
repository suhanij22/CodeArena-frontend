import axios from "axios";
import { useState } from "react";
import { useParams } from "react-router";
import axiosClient from "../utils/axiosClient";
import { useForm } from "react-hook-form";

function AdminUpload(){
    const {problemId}= useParams();
    const {register,handleSubmit,watch,reset,setError,clearErrors,formState: { errors },} = useForm();
    const [uploading,setUploading]= useState(false);
    const [uploadProgress,setUploadProgress]= useState(0);
    const [uploadedVideo,setUploadedVideo]= useState(null);

    const selectedFile = watch("videoFile")?.[0];

    //upload video to cloudinary
    const onSubmit= async(data)=>{
        const file =data.videoFile[0];
        
        setUploading(true);
        setUploadProgress(0);
        clearErrors();

        try{
            //get the digital signature 
            const signatureResponse= await axiosClient.get(`/video/create/${problemId}`);
            const {signature,timestamp, public_id, api_key,cloud_name,upload_url,eager}= signatureResponse.data;
            
            const formData= new FormData(); //to send the data 
            formData.append('file',file);
            formData.append('signature',signature);
            formData.append('timestamp',timestamp);
            formData.append('public_id',public_id);
            formData.append('api_key',api_key);
            if (eager) {
              formData.append("eager", eager);
            }

            //upload it directly to the cloudinary
            const uploadResponse=await axios.post(upload_url,formData,{  //use axios only because axiosClient sents data to the baseUrl but we need to sent the data to uploadUrl that is given hence 
                headers:{
                    'Content-Type':'multipart/form-data'
                },
                onUploadProgress:(progressEvent)=>{
                    const progress= Math.round((progressEvent.loaded*100)/progressEvent.total);
                    setUploadProgress(progress);
                }
            });

            const cloudinaryResult= uploadResponse.data;

            //save video metadata to backend
            const metadataResponse= await axiosClient.post('/video/save',{
                problemId:problemId,
                cloudinaryPublicId: cloudinaryResult.public_id,
                secureUrl:cloudinaryResult.secure_url,
                duration: cloudinaryResult.duration
            });

            setUploadedVideo(metadataResponse.data.videoSolution);
            reset(); //reset form after successfull upload
        }
        catch(err)
        {
            console.error('upload error:',err);
            setError('root',{
                type:'manual',
                message: err.response?.data?.message||'upload failed. Please try again'
            });
        }
        finally{
            setUploading(false);
            setUploadProgress(0);
        }
    };

    //format file size
    const formatFileSize=(bytes)=>{
        if(bytes===0) return '0 Bytes';
        const k=1024;
        const sizes=['Bytes','KB','MB','GB'];
        const i=Math.floor(Math.log(bytes)/Math.log(k));
        return parseFloat((bytes/Math.pow(k,i)).toFixed(2))+' '+sizes[i];
    };

    //format duration
    const formatDuration= (seconds)=>{
        const min= Math.floor(seconds/60);
        const secs= Math.floor(seconds%60);
        return `${min}:${secs.toString().padStart(2,'0')}`;
    }

    return (
  <div className="min-h-screen bg-[#171b27] flex justify-center items-start pt-20">
    <div className="w-96 bg-[#1d2233] rounded-lg shadow-lg p-6">

      <h2 className="text-white text-xl font-bold mb-1">
        Upload Video
      </h2>

      <p className="text-gray-400 text-sm mb-4">
        Choose video file
      </p>

      <form onSubmit={handleSubmit(onSubmit)}>

        {/* File Input */}
        <input
          type="file"
          accept="video/*"
          {...register("videoFile", {
            required: "Please select a video",
          })}
          className="block w-full text-sm text-white
          file:mr-4 file:px-4 file:py-2
          file:border-0
          file:bg-white
          file:text-black
          file:rounded
          cursor-pointer"
        />

        {/* Selected File */}
        {selectedFile && (
          <div className="mt-5 bg-sky-500 rounded-md p-4 text-sm">

            <p className="font-semibold text-black">
              Selected File:
            </p>

            <p className="text-black break-all">
              {selectedFile.name}
            </p>

            <p className="text-black">
              Size: {formatFileSize(selectedFile.size)}
            </p>

          </div>
        )}

        {/* Upload Progress */}
        {uploading && (
          <div className="mt-4">

            <div className="h-3 bg-gray-700 rounded-full overflow-hidden">
              <div
                className="bg-green-500 h-full transition-all"
                style={{
                  width: `${uploadProgress}%`,
                }}
              />
            </div>

            <p className="text-center text-white mt-2">
              {uploadProgress}%
            </p>

          </div>
        )}

        {/* Error */}
        {errors.root && (
          <div className="mt-4 bg-pink-500 text-black rounded-md px-3 py-2 text-sm">
            {errors.root.message}
          </div>
        )}

        {/* Success */}
        {uploadedVideo && (
          <div className="mt-4 bg-green-500 rounded-md p-3">

            <p className="font-semibold">
              Upload Successful!
            </p>

            <p className="text-sm break-all">
              {uploadedVideo.secureUrl}
            </p>

          </div>
        )}

        <button
          type="submit"
          disabled={uploading}
          className="mt-6 w-full bg-violet-600 hover:bg-violet-700 disabled:bg-gray-500 text-white py-2 rounded font-semibold transition"
        >
          {uploading ? "Uploading..." : "Upload Video"}
        </button>

      </form>

    </div>
  </div>
);
}

export default AdminUpload;