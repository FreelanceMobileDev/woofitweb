'use client';
import DeshBorad from "../../dashboard/DashCompoent";
import SettingSidebar from "../settingSidebar";
import { Downarrow, Rightarrow } from '../../../../public';
import styles from '../Setting.module.css'
import React, { useEffect, useState } from 'react';
import { getFaqsData } from "../../../api/helper";
import Loader from "../../_components/Loader";

function page() {
    const [openIndex, setOpenIndex] = useState(null);
    const [loading, setLoading] = useState(false);
    const [List, setList] = useState([])

    const handleToggle = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };


    const getFaqs = async (data = "") => {
        setLoading(true)
        const respone = await getFaqsData(data)
        // console.log(respone.data.data, '===respone')
        setList(respone.data.data)
        setLoading(false)
      }
    
      useEffect(() => {
        getFaqs()
      }, [])

    const faqData = [
        {
            question: " What Is The Duration Of The Staff Augmentation Contract?",
            answer: "",
        },
        {
            question: "What Is The Cost Of Training Services And How Is It Calculated?",
            answer: "Lorem Ipsum Dolor Sit Amet, Consectetur Adipiscing Elit, Sed Do Eiusmod Tempor Incididunt Ut Labore Et Dolore Magna Aliqua. Ut Enim Ad Minim Veniam, Quis Nostrud Exercitation Ullamco Laboris Nisi Ut Aliquip Ex Ea Commodo Consequat. Duis Aute Irure Dolor In Reprehenderit In Voluptate Velit Esse Cillum Dolore Eu Fugiat Nulla Pariatur. Excepteur Sint Occaecat Cupidatat Non Proident, Sunt In Culpa Qui Officia Deserunt Mollit Anim Id Est Laborum.",
        },
        {
            question: "How Do You Handle Communication With Clients In Different Time Zones?",
            answer: "",
        },
        {
            question: "Where Can I Find My Activation Number?",
            answer: "",
        },
        {
            question: "What Types Of Roles Can Be Filled Through Staff Augmentation?",
            answer: "",
        },
        {
            question: "On How Many Devices Can I Use CleanMyMac X?",
            answer: "",
        },
    ];

    return (
        <>
            <DeshBorad >
                <SettingSidebar >
                    <Loader loading={loading} />
                    <div className={styles.right_div_data}>
                        <div className={styles.faqContainer}>
                            {List&&List.map((item, index) => (
                                <div key={index} className={styles.faqItem}>
                                    <div className={styles.question} onClick={() => handleToggle(index)}>
                                        <span>{index + 1}. {item.question}</span>
                                        <span className={styles.arrow}>
                                            {openIndex === index ? <Downarrow /> : <Rightarrow />}
                                        </span>
                                    </div>
                                    {openIndex === index && <div className={styles.answer}>{item.answer}</div>}
                                </div>
                            ))}
                        </div>
                    </div>

                </SettingSidebar>
            </DeshBorad>
        </>
    )
}

export default page