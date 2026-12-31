import React, { useEffect, useState } from 'react'



export default function useFetch(url) {
    const [data, setData] = useState()

    useEffect(() => {
        (async () => {
            try {
                const p = await fetch(url)
                if (!p.ok) {
                    throw new Error(`${p.status}-${p.statusText}`)
                }
                const res = await p.json();
                setData(res);
                console.log(res)
            } catch (e) {
                console.error(e)
            }


        })()
    }, []
    )

    return (
        { data }
    )
}
