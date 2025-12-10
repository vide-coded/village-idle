import React, { useRef, useEffect } from 'react';
import { Container, useApp } from '@pixi/react';


interface ViewportProps {
    children: React.ReactNode;
}

export const Viewport: React.FC<ViewportProps> = ({ children }) => {
    const app = useApp();
    const containerRef = useRef<any>(null); // Pixi Container instance

    // Basic Pan/Zoom state
    const state = useRef({
        isDragging: false,
        lastX: 0,
        lastY: 0,
        zoom: 1,
        x: window.innerWidth / 2, // Center initial view
        y: window.innerHeight / 4,
    });

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        // Set initial position
        container.x = state.current.x;
        container.y = state.current.y;
        container.scale.set(state.current.zoom);

        const onWheel = (e: WheelEvent) => {
            e.preventDefault();
            const zoomFactor = 1.1;
            const direction = e.deltaY > 0 ? 1 / zoomFactor : zoomFactor;

            const newZoom = Math.max(0.1, Math.min(5, state.current.zoom * direction));
            state.current.zoom = newZoom;

            container.scale.set(newZoom);
        };

        const onMouseDown = (e: MouseEvent) => {
            state.current.isDragging = true;
            state.current.lastX = e.clientX;
            state.current.lastY = e.clientY;
        };

        const onMouseMove = (e: MouseEvent) => {
            if (!state.current.isDragging) return;

            const dx = e.clientX - state.current.lastX;
            const dy = e.clientY - state.current.lastY;

            state.current.x += dx;
            state.current.y += dy;
            state.current.lastX = e.clientX;
            state.current.lastY = e.clientY;

            container.x = state.current.x;
            container.y = state.current.y;
        };

        const onMouseUp = () => {
            state.current.isDragging = false;
        };

        // Add listeners to canvas
        const canvas = app.view as unknown as HTMLCanvasElement;
        canvas.addEventListener('wheel', onWheel);
        canvas.addEventListener('mousedown', onMouseDown);
        window.addEventListener('mousemove', onMouseMove);
        window.addEventListener('mouseup', onMouseUp);

        return () => {
            canvas.removeEventListener('wheel', onWheel);
            canvas.removeEventListener('mousedown', onMouseDown);
            window.removeEventListener('mousemove', onMouseMove);
            window.removeEventListener('mouseup', onMouseUp);
        };
    }, [app]);

    return (
        <Container ref={containerRef}>
            {children}
        </Container>
    );
};
