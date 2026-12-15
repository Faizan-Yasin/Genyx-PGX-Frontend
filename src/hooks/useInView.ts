import { useCallback, useEffect, useState } from "react"

export const useInView = <T extends HTMLElement = HTMLDivElement>() => {
    const [element, setElement] = useState<T | null>(null)
    const [isInView, setIsInView] = useState(false)

    const ref = useCallback((node: T | null) => {
        setElement(node)
    }, [])

    useEffect(() => {
        if (!element || isInView) return

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsInView(true)
                    observer.unobserve(entry.target)
                }
            },
            {
                threshold: 0,
                rootMargin: "0px",
            }
        )

        observer.observe(element)

        return () => {
            observer.disconnect()
        }
    }, [element, isInView])

    return { ref, isInView }
}