import React from 'react'
import { useParams } from 'react-router'
import Container from '../../../components/common/Container'

const SingleProductIndex = () => {

    const param = useParams()

  return (
    <section>
        <Container>
            <div className="">
                <h1 className='text-3xl font-bold'>SingleProductIndex: {param && param.id}</h1>
            </div>
        </Container>
    </section>
  )
}

export default SingleProductIndex