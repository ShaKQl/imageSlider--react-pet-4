import { useState, useEffect } from 'react'
import { BsArrowLeftCircleFill, BsArrowRightCircleFill } from 'react-icons/bs';
import './styles.css'


const ImageSlider = ({ url, size }) => {
    const [images, setImages] = useState([])
    const [currSlide, setCurrSlide] = useState(0)
    const [loading, setLoading] = useState(true)

    const [err, setErr] = useState('')

    const fetchImages = async (path, limit) => {
        try {
            setLoading(true)
            const response = await fetch(`${path}?page=1&limit=${limit}`)
            const data = await response.json()
            if (data) {
                setImages(data)
                setLoading(false)
            }

        } catch (error) {
            setErr(error);
            // console.log(error);
        }
    }

    useEffect(() => {
        if (url !== '') fetchImages(url, size)
    }, [url])


    if (loading) {
        return <div className="">Please Wait until the data is utilized</div>
    }

    if (err !== '') {
        return <div className="error">An Error occured: {err}</div>
    }

    const handlePrevious = () => {
        setCurrSlide(currSlide === 0 ? images.length - 1 : currSlide - 1)
    }
    const handleNext = () => {
        setCurrSlide(currSlide === images.length - 1 ? 0 : currSlide + 1)

    }

    const handleClick = (index) => {
        setCurrSlide(index)
    }

    // console.log(images);

    return (
        <>
            <div className="container">
                {/* {console.log(images)} */}
                <BsArrowLeftCircleFill onClick={handlePrevious} className='arrow arrow-left'></BsArrowLeftCircleFill>
                {
                    images && images.length ?
                        images.map(
                            (imagesItem, index) => (
                                <img src={imagesItem.download_url} alt={imagesItem.url} key={imagesItem.id} className={currSlide === index ? 'image' : 'hide-image'} />
                            )
                        )
                        : <p>Error bratha</p>

                }
                <BsArrowRightCircleFill onClick={handleNext} className='arrow arrow-right'></BsArrowRightCircleFill>
                <span className="circle-indicator">
                    {
                        images && images.length
                            ? images.map((_, index) => (
                                <button key={_.id} onClick={()=>handleClick(index)} className={currSlide === index? 'currIndicator': 'hide-currIndicator'}></button>
                            ))
                            : error
                    }
                </span>
            </div>
        </>
    )
}

export default ImageSlider











