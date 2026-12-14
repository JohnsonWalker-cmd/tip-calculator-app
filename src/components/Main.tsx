
import Button from './Button'
import Person from '../assets/images/icon-person.svg'
import Input from './Input'
import { useState } from 'react'


export default function Main(){
    const [ bill , setBill] = useState('')
    const [ people , setPeople] = useState('')
    const [tipPercentage , setTipPercentage] = useState(0);
    const [selectedTip , setSelectedTip] = useState<number | null>(null);
    const [ custom , setCustom] = useState('')
    
    function handleTipClick(percentage:number){
        setTipPercentage(percentage)
        setSelectedTip(percentage)
        setCustom('')
    }

    function calculateTipPerPerson(){
        const billAmount = parseFloat(bill)
        const numPeople = parseFloat(people)

        if(!billAmount || !numPeople || !tipPercentage || numPeople === 0){
            return 0
        }

        const tipAmount = billAmount * (tipPercentage / 100);
        const tipPerPerson = tipAmount / numPeople ;

        return tipPerPerson;
    }

    function calculateTotalPerPerson(){
        const billAmount = parseFloat(bill)
        const numPeople = parseFloat(people)

        if(!billAmount || !numPeople || numPeople === 0){
            return 0
        }

        const tipAmount = billAmount * (tipPercentage / 100);
        const totalAmount = billAmount + tipAmount ;

        const totalPerPerson = totalAmount / numPeople


        return totalPerPerson


    }

    const tipPerPerson = calculateTipPerPerson();
    const totalPerPerson = calculateTotalPerPerson();
    
    return (
        <div className="bg-white w-full rounded-t-2xl py-6 px-6 mt-5 md:flex md:gap-4 md:max-w-full md:w-[900px] md:rounded-b-2xl">
            <div className='md:flex-1'>
                <h2 className="font-display text-grey-500 text-md mb-2">Bill</h2>
                <form className="relative mb-4">
                    <span className="absolute left-2 top-2 text-grey-400 text-xl">$</span>
                    <Input
                        type="text"
                        name='bill'
                        value={bill}
                        className="w-full bg-grey-50 py-2 px-2 text-right"
                        placeholder='0'
                        onChange={(e) => setBill(e.target.value)}
                    />
                </form>
                <h2 className="text-grey-500 font-display">Select Tip %</h2>
                <div className='grid grid-cols-2 gap-3 mt-5 md:grid-cols-3'>
                    <Button  onClick={() => handleTipClick(5)} isSelected={selectedTip === 5}>5%</Button>
                    <Button  onClick={() => handleTipClick(10)} isSelected={selectedTip === 10}>10%</Button>
                    <Button  onClick={() => handleTipClick(15)} isSelected={selectedTip === 15}>15%</Button>
                    <Button  onClick={() => handleTipClick(25)} isSelected={selectedTip === 25}>25%</Button>
                    <Button  onClick={() => handleTipClick(50)} isSelected={selectedTip === 50}>50%</Button>
                    <Input
                    type='text'
                    placeholder='Custom'
                    value={custom}
                    className='bg-grey-200 rounded-md text-green-900 text-right px-6 py-3 '
                    onChange={
                        (e) => {
                        const customValue = parseFloat(e.target.value) || 0 ;
                        setCustom(e.target.value)
                        setTipPercentage(customValue)
                        setSelectedTip(null)
                    }}
                    />
                </div>
                <div className='mt-5'>
                    <h2 className='font-display text-grey-400 font-medium'>Number of People</h2>
                    <form className='relative'>
                        <img
                        src={Person}
                        className='absolute top-5 bottom-1/2 left-2'
                        />
                        <Input
                        type='text'
                        name='person'
                        value={people}
                        placeholder='0'
                        className='w-full bg-grey-200 mt-2 rounded-md p-2 text-right'
                        onChange={(e) => setPeople(e.target.value)}
                        />
                    </form>
                </div>
                
            </div>
            <div className='bg-green-900 p-4 rounded-sm mt-5 font-display flex flex-col gap-6 md:flex-1'>
                <div className='md:flex-1 md:flex md:flex-col md:gap-8'>
                    <div className='flex justify-between'>
                        <div className='flex flex-col'>
                            <h3 className='text-white'>Tip Amount</h3>
                            <p className='text-grey-400'>/ person</p>
                        </div>
                        <p className='text-green-700 text-2xl'>${tipPerPerson.toFixed(2)}</p>
                    </div>
                    <div className='flex justify-between'>
                        <div className='flex flex-col'>
                            <h3 className='text-white'>Total</h3>
                            <p className='text-grey-400'>/ person</p>
                        </div>
                        <p className='text-green-700 text-2xl'>${totalPerPerson.toFixed(2)}</p>
                    </div>
                </div>
                <button 
                onClick={() => {
                    setBill('')
                    setPeople('')
                    setTipPercentage(0)
                    setSelectedTip(null)
                    setCustom('')
                }}
                className='bg-green-700 p-4 rounded-md text-green-950'
                >
                    RESET
                </button>
            </div>

        </div>
    )
}