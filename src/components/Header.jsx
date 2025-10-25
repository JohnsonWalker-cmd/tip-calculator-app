import logo from '../assets/images/logo.svg'

export default function Header(){
    return (
        <div className='flex justify-center items-center'>
            <img src={logo} className='object-cover max-w-full'/>
        </div>
    )
}