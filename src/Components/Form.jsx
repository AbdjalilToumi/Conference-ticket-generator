import { useCallback, useEffect, useRef, useState } from 'react';
import SVG from 'react-inlinesvg';


function Form(props){
    let [file, setFile] = useState(null);
    let [fileUrl, setFileurl] = useState(null);
    const errorName = useRef(null);
    const errorGitUserName = useRef(null);
    const errorEmail = useRef(null);
    const NameInput = useRef(null);
    const mainContainer = useRef(null);
    const EmailInput = useRef(null);
    const GitUserNameInput = useRef(null);
    const inputFileTage = useRef(null);
    const FormRef = useRef(null);
    const errorFilePara = useRef(null);
    const errorFileSize = useRef(null);
    const hamdleInputFocus = (event) => {
        let parent = event.target.parentElement;
        parent.style.borderWidth = "3px";
    }
    const hanleInputBlur = (event) =>{
        let parent = event.target.parentElement;
        parent.style.borderWidth = "0px";
    }
    
    const handleUploadClick = () => {
        inputFileTage.current.click();
    }
    const handleInputChange = (event) =>{
        const selectedFile = event.target.files[0]; 
        if(selectedFile){
            let fileSize = selectedFile.size / (1024);
            if(fileSize < 500){
                setFile(selectedFile)
            }
            else{
                setFile(null);
                let elementCalssList = errorFileSize.current.classList;
                elementCalssList.add("text-red-500");
                errorFileSize.current.firstChild.setAttribute("fill", "red");
                let paragraph = errorFileSize.current.children.item(1);
                paragraph.textContent = "File Too large. Please upload a photo under 500KB."
                setTimeout(() => {
                    elementCalssList.remove("text-red-500");
                    errorFileSize.current.firstChild.setAttribute("fill", "");  
                    paragraph.textContent = "Upload your photo (JPG,or PNG, max size: 5MB).";
                }, 5000);
            }
        }
    }   

    // handle form submit 
    let handleFormSubmit = useCallback(async (event) => {
        event.preventDefault();
        let EmailReg = /^[\w.-]+@gmail\.com$/i;
        let userInfo = new Object();
        if(!file){
            let elementCalssList = errorFileSize.current.classList;
            // elementCalssList.add("text-red-500");
            errorFileSize.current.firstChild.setAttribute("fill", "red");
            let paragraph = errorFileSize.current.children.item(1);
            paragraph.classList.add('text-red-500');
            paragraph.textContent = "File is recommanded.";
            setTimeout(() => {
                elementCalssList.remove("text-red-500");
                errorFileSize.current.firstChild.setAttribute("fill", "");  
                paragraph.textContent = "Upload your photo (JPG,or PNG, max size: 5MB).";
                paragraph.classList.remove("text-red-500");
            }, 5000);
        }
        else{
            userInfo.userFile = file;
        }
        // check the username 
        if(NameInput.current.value === ""){
            errorName.current.classList.remove("hidden");
            errorName.current.classList.add("flex");
            const TimeoutId = setTimeout(() => {
                errorName.current.classList.remove("flex");
                errorName.current.classList.add("hidden");               
            }, 5000);
            clearTimeout(TimeoutId);
        }
        else{
            userInfo.userName = NameInput.current.value;
        }
        // check email
        if(!EmailReg.test(EmailInput.current.value)){
            errorEmail.current.classList.remove("hidden");
            errorEmail.current.classList.add('flex');

            const TimeoutId = setTimeout(() => {
                errorEmail.current.classList.remove("flex");
                errorEmail.current.classList.add("hidden");               
            }, 5000);
            clearTimeout(TimeoutId);
        }else{
            userInfo.userEmail =  EmailInput.current.value;
        }
        // check gitHubt user name 
        if(GitUserNameInput.current.value === ""){
            errorGitUserName.current.classList.remove("hidden");
            errorGitUserName.current.classList.add("flex");
            
            const TimeoutId = setTimeout(() => {
                errorGitUserName.current.classList.remove("flex");
                errorGitUserName.current.classList.add("hidden");               
            }, 5000);
            clearTimeout(TimeoutId);
        }
        else{
            userInfo.userGit = GitUserNameInput.current.value;
            props.onFormData(userInfo);
            FormRef.current.reset();
            // FormRef.current.classList.remove('flex');
            // FormRef.current.classList.add("hidden");
            setFile(null);
        }

    })
     


    const handleRemoveFile = () => {
        setFile(null);
        if (inputFileTage.current) {
            inputFileTage.current.value = "";
        }
    }
    
    useEffect(() => {
        if(file){
            const reader = new FileReader();

            reader.onload = () => {
                setFileurl(reader.result);
            }
            reader.readAsDataURL(file);
        } else {
            setFileurl(null);
        }
    }, [file])

    return (
        <div ref={mainContainer}
className="flex flex-col p-5 items-center justify-between w-full z-10 overflow-auto"
        >
            <form onSubmit={(event) => handleFormSubmit(event)} ref={FormRef} className='flex flex-col w-full items-center justify-center gap-[1.5rem]'>
                <label htmlFor="file" className='text-5xl ml-2 mr-[70%] text-white sm:text-3xl md:text-3xl md:mr-[30%] lg:mr-[25%]'>Upload file</label>
                <div   className='bg-[var(--bg-upload-color)]  border-solid border-[var(--border-upload-color)] w-full p-1 rounded-lg flex flex-col items-center justify-center gap-5 sm:w-[min(100%,_400px)] md:w-[40%] lg:w-[30%] hover:border-[2px]'>
                    <div className='w-full h-full flex flex-col items-center justify-center gap-5 p-5 border-[2px] border-dashed border-[var(--border-upload-color)] rounded-lg'>
                        {!fileUrl ? (
                            <>
                                <div onClick={handleUploadClick} className='p-2 w-fit h-fit bg-[var(--bg-upload-icon-color)] rounded-lg cursor-pointer'>
                                    <img src="/images/icon-upload.svg" alt="upload icon" />
                                </div>
                                <p className='text-2xl text-[var(--upload-text-color)] '>
                                    Drag and drop or click to upload
                                </p>
                            </>
                        ) : (
                            <>
                                <div className='p-2 w-fit h-fit bg-[var(--bg-upload-icon-color)] rounded-lg'>
                                    <img src={fileUrl} alt="uploaded file"  className='w-20 h-20 outline-none border-none object-cover'/> 
                                </div>
                                <div className='flex flex-row gap-2 text-white '>
                                    <button type="button" onClick={handleRemoveFile} className='bg-[var(--bg-upload-icon-color)] py-1 px-2 text-lg underline'>
                                            Remove Image
                                    </button>
                                    <button type="button" onClick={handleUploadClick} className='bg-[var(--bg-upload-icon-color)] py-1 px-2 text-lg underline'>
                                            Change Image
                                    </button>
                                </div>
                            </>
                        )}
                        <input accept='image/*' onChange={handleInputChange} ref={inputFileTage} type="file" className='hidden' />
                    </div>
                </div>
                <div className='flex flex-row justify-center items-center gap-2 text-white text-md self-center mr-19 md:mr-40 lg:mr-32 md:text-xl lg:text-xl' ref={errorFileSize}>
                    <SVG src='/images/icon-info.svg'  />
                    <p>Upload your photo (JPG,or PNG, max size: 5MB).</p>
                </div>
                {/* Name input */}
                <label htmlFor="name" className='text-5xl ml-2 mr-[70%] text-white sm:text-3xl md:text-3xl md:mr-[30%] lg:mr-[25%] '>Full Name</label>
                <div className='w-full flex justify-center items-center border-[var(--Neutral-700)] sm:w-[min(100%,_400px)] rounded-xl' >
                    <input onFocus={(event) => hamdleInputFocus(event)} ref={NameInput} onBlur={(event) => hanleInputBlur(event)} name="name" type="text" placeholder="Your Name" className='w-full p-5 rounded-xl bg-white/10 border border-white/30 backdrop-blur-md text-3xl text-white placeholder:text-white/50 focus:outline-none sm:w-[min(100%,_400px)]'/>
                </div>

                <div className='hidden flex-row justify-center items-center gap-2 text-red-500 text-md self-center mr-48 md:mr-40 lg:mr-32 md:text-xl lg:text-xl' ref={errorName}>
                    <SVG src='/images/icon-info.svg'  fill='red'/>
                    <p>This recommanded flied.</p>
                </div>
                    
                {/* Email input */}
                <label htmlFor="email" className='text-5xl ml-2 mr-[70%] text-white sm:text-3xl md:text-3xl md:mr-[30%] lg:mr-[25%]'>Email Address</label>
                <div className='w-full flex justify-center items-center border-[var(--Neutral-700)] sm:w-[min(100%,_400px)] rounded-xl'> 
                    <input  ref={EmailInput} onFocus={(event) => hamdleInputFocus(event)} onBlur={(event) => hanleInputBlur(event)} type="email" placeholder="your.email@example.com" className='w-full p-5 rounded-xl bg-white/10 border border-white/30 backdrop-blur-md text-3xl text-white placeholder:text-white/50 focus:outline-none sm:w-[min(100%,_400px)] '/>
                </div>

                <div className='hidden flex-row justify-center items-center gap-2 text-red-500 text-md self-center mr-38 md:mr-40 lg:mr-32 md:text-xl lg:text-xl' ref={errorEmail}>
                    <SVG src='/images/icon-info.svg'  fill='red'/>
                    <p>Please enter a valid email adresse.</p>
                </div>

                {/* GitUser Name  */}
                <label htmlFor="github" className='text-5xl ml-2 mr-[70%] text-white sm:text-3xl md:text-3xl md:mr-[30%] lg:mr-[25%]'>GitHub Username</label>
                <div className='w-full flex justify-center items-center border-[var(--Neutral-700)] sm:w-[min(100%,_400px)] rounded-xl'>
                    <input ref={GitUserNameInput} onFocus={(event) => hamdleInputFocus(event)} onBlur={(event) => hanleInputBlur(event)} name="github" type="text" placeholder="your-github-handle" className='w-full p-5 rounded-xl bg-white/10 border border-white/30 backdrop-blur-md text-3xl text-white placeholder:text-white/50 focus:outline-none sm:w-[min(100%,_400px)] '/>
                </div>

                <div className='hidden flex-row justify-center items-center gap-2 text-red-500 text-md self-center mr-48 md:mr-40 lg:mr-32 md:text-xl lg:text-xl' ref={errorGitUserName}>
                    <SVG src='/images/icon-info.svg'  fill='red' />
                    <p>This recommanded flied.</p>
                </div>
                <button type="submit" className='text-3xl text-[var(--Neutral-900)] font-bold bg-[var(--Orange-500)] mt-2 w-full  h-20 rounded-sm p-1 sm:w-[100%] md:w-[400px]  lg:w-[400px]'>Generate My Ticket</button>
            </form>
        </div>
    )
}

export default Form;