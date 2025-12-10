import React, { useState, useEffect } from 'react';
import { Stage } from '@pixi/react';
import { Viewport } from '../renderer/Viewport';
import { GridRenderer } from '../renderer/GridRenderer';
import { useGridStore } from '../store/gridStore';

export const GameCanvas: React.FC = () => {
    const chunks = useGridStore(state => state.chunks);
    const [dimensions, setDimensions] = useState({ width: window.innerWidth, height: window.innerHeight });

    useEffect(() => {
        const onResize = () => {
            setDimensions({ width: window.innerWidth, height: window.innerHeight });
        };
        window.addEventListener('resize', onResize);
        return () => window.removeEventListener('resize', onResize);
    }, []);

    // Debug: Log chunks to console
    useEffect(() => {
        console.log('GameCanvas chunks:', chunks);
        console.log('Number of chunks:', Object.keys(chunks).length);
        if (Object.keys(chunks).length === 0) {
            console.error('No chunks loaded! Grid store may not be initialized properly.');
        }
    }, [chunks]);

    const hasChunks = Object.keys(chunks).length > 0;

    return (
        <div className="w-full h-full absolute inset-0 pointer-events-auto">
            {!hasChunks && (
                <div className="absolute inset-0 flex items-center justify-center text-white z-50">
                    <div className="text-center">
                        <p className="text-xl mb-2">⚠️ No grid chunks loaded</p>
                        <p className="text-sm text-slate-400">Check console for details</p>
                    </div>
                </div>
            )}
            <Stage
                width={dimensions.width}
                height={dimensions.height}
                options={{
                    backgroundColor: 0x1a1f2e,
                    resolution: window.devicePixelRatio || 1,
                    autoDensity: true,
                    eventMode: 'static' // Enable interaction
                }}
                className="block"
            >
                <Viewport>
                    <GridRenderer chunks={chunks} />
                </Viewport>
            </Stage>
        </div>
    );
};
